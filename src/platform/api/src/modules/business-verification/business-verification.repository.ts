import { randomUUID } from "node:crypto";
import { sql, type Kysely, type Transaction } from "kysely";
import type { TradesDatabase } from "../../database/schema.js";
import type {
  VerificationApplicationInput,
  VerificationApplicationRecord,
  VerificationDecisionInput,
  VerificationEvent,
  VerificationStatus
} from "./business-verification.types.js";

type Row = {
  id: number;
  uuid: string;
  business_uuid: string;
  requested_state: VerificationApplicationRecord["requestedState"];
  status: VerificationStatus;
  submitted_by: string;
  reviewer_email: string;
  decision_note: string;
  decided_at: Date | string | null;
  created_at: Date | string;
};

export class BusinessVerificationRepository {
  constructor(private readonly database: Kysely<TradesDatabase>) {}

  async listOwned(actorEmail: string) {
    const result =
      await sql<Row>`SELECT a.*,b.uuid AS business_uuid FROM b2b_verification_applications a
      INNER JOIN b2b_businesses b ON b.id=a.business_id
      INNER JOIN b2b_business_memberships m ON m.business_id=b.id
      WHERE m.user_email=${actorEmail} AND m.status='active' ORDER BY a.created_at DESC`.execute(
        this.database
      );
    return Promise.all(result.rows.map((row) => hydrate(this.database, row)));
  }

  async listForReview() {
    const result =
      await sql<Row>`SELECT a.*,b.uuid AS business_uuid FROM b2b_verification_applications a
      INNER JOIN b2b_businesses b ON b.id=a.business_id ORDER BY a.created_at DESC`.execute(
        this.database
      );
    return Promise.all(result.rows.map((row) => hydrate(this.database, row)));
  }

  async create(
    input: VerificationApplicationInput,
    businessId: number,
    actorEmail: string,
    eventFactory: (record: VerificationApplicationRecord) => VerificationEvent
  ) {
    return this.database.transaction().execute(async (transaction) => {
      const uuid = randomUUID();
      const inserted = await sql`INSERT INTO b2b_verification_applications
        (uuid,business_id,requested_state,status,submitted_by,decision_note)
        VALUES (${uuid},${businessId},${input.requestedState},'submitted',${actorEmail},'')`.execute(
        transaction
      );
      const applicationId = Number(inserted.insertId);
      for (const evidence of input.evidence) {
        await sql`INSERT INTO b2b_verification_evidence
          (uuid,application_id,kind,reference_value,file_path)
          VALUES (${randomUUID()},${applicationId},${evidence.kind},${evidence.reference},${evidence.filePath})`.execute(
          transaction
        );
      }
      const record = await getByUuid(transaction, uuid);
      await insertOutbox(transaction, eventFactory(record));
      return record;
    });
  }

  async decide(
    uuid: string,
    input: VerificationDecisionInput,
    reviewerEmail: string,
    applyState: (
      transaction: Transaction<TradesDatabase>,
      businessId: number,
      state: VerificationApplicationRecord["requestedState"] | "unverified"
    ) => Promise<void>,
    eventFactory: (record: VerificationApplicationRecord) => VerificationEvent
  ) {
    return this.database.transaction().execute(async (transaction) => {
      const current = await sql<{
        business_id: number;
        requested_state: VerificationApplicationRecord["requestedState"];
        status: VerificationStatus;
      }>`SELECT business_id,requested_state,status FROM b2b_verification_applications WHERE uuid=${uuid} FOR UPDATE`.execute(
        transaction
      );
      const application = current.rows[0];
      if (!application || !["submitted", "under_review"].includes(application.status)) return null;
      const status = input.decision === "approve" ? "approved" : "rejected";
      await sql`UPDATE b2b_verification_applications SET status=${status},reviewer_email=${reviewerEmail},decision_note=${input.note},decided_at=CURRENT_TIMESTAMP WHERE uuid=${uuid}`.execute(
        transaction
      );
      await applyState(
        transaction,
        application.business_id,
        input.decision === "approve" ? application.requested_state : "unverified"
      );
      const record = await getByUuid(transaction, uuid);
      await insertOutbox(transaction, eventFactory(record));
      return record;
    });
  }
}

async function getByUuid(database: Kysely<TradesDatabase>, uuid: string) {
  const result =
    await sql<Row>`SELECT a.*,b.uuid AS business_uuid FROM b2b_verification_applications a
    INNER JOIN b2b_businesses b ON b.id=a.business_id WHERE a.uuid=${uuid} LIMIT 1`.execute(
      database
    );
  return hydrate(database, result.rows[0]!);
}

async function hydrate(
  database: Kysely<TradesDatabase>,
  row: Row
): Promise<VerificationApplicationRecord> {
  const evidence = await sql<{
    kind: VerificationApplicationRecord["evidence"][number]["kind"];
    reference_value: string;
    file_path: string;
  }>`SELECT kind,reference_value,file_path FROM b2b_verification_evidence WHERE application_id=${row.id} ORDER BY id`.execute(
    database
  );
  return {
    businessUuid: row.business_uuid,
    createdAt: new Date(row.created_at).toISOString(),
    decidedAt: row.decided_at ? new Date(row.decided_at).toISOString() : null,
    decisionNote: row.decision_note,
    evidence: evidence.rows.map((item) => ({
      filePath: item.file_path,
      kind: item.kind,
      reference: item.reference_value
    })),
    id: row.id,
    requestedState: row.requested_state,
    reviewerEmail: row.reviewer_email,
    status: row.status,
    submittedBy: row.submitted_by,
    uuid: row.uuid
  };
}

async function insertOutbox(transaction: Transaction<TradesDatabase>, event: VerificationEvent) {
  await sql`INSERT INTO b2b_queue_outbox
    (uuid,queue_name,job_name,idempotency_key,payload_json,status,available_at)
    VALUES (${outboxUuid()},'b2b.verification',${event.eventName},${`${event.eventName}:${event.payload.applicationUuid}:${event.occurredAt}`},${JSON.stringify(event)},'pending',CURRENT_TIMESTAMP)`.execute(
    transaction
  );
}

function outboxUuid() {
  return randomUUID().replaceAll("-", "").slice(0, 32);
}
