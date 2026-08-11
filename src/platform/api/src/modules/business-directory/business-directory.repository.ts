import { randomUUID } from "node:crypto";
import { sql, type Kysely, type Transaction } from "kysely";
import type { TradesDatabase } from "../../database/schema.js";
import type {
  BusinessDirectoryEvent,
  BusinessDirectoryInput,
  BusinessDirectoryRecord,
  BusinessStatus,
  MembershipRole
} from "./business-directory.types.js";

type Row = {
  id: number;
  uuid: string;
  legal_name: string;
  public_name: string;
  kind: BusinessDirectoryInput["kind"];
  description: string;
  city: string;
  country: string;
  website: string;
  status: BusinessStatus;
  verification_state: BusinessDirectoryRecord["verificationState"];
  membership_role: MembershipRole | null;
  created_at: Date | string;
};

export class BusinessDirectoryRepository {
  constructor(private readonly database: Kysely<TradesDatabase>) {}

  async listOwned(actorEmail: string) {
    const result = await sql<Row>`SELECT b.*,m.role AS membership_role
      FROM b2b_businesses b
      INNER JOIN b2b_business_memberships m ON m.business_id=b.id
      WHERE m.user_email=${actorEmail} AND m.status='active'
      ORDER BY b.public_name`.execute(this.database);
    return Promise.all(result.rows.map((row) => this.hydrate(row)));
  }

  async listPublished() {
    const result = await sql<Row>`SELECT b.*,NULL AS membership_role FROM b2b_businesses b
      WHERE b.status='published' ORDER BY b.public_name`.execute(this.database);
    return Promise.all(result.rows.map((row) => this.hydrate(row)));
  }

  async getOwned(uuid: string, actorEmail: string) {
    const result = await sql<Row>`SELECT b.*,m.role AS membership_role
      FROM b2b_businesses b
      INNER JOIN b2b_business_memberships m ON m.business_id=b.id
      WHERE b.uuid=${uuid} AND m.user_email=${actorEmail} AND m.status='active' LIMIT 1`.execute(
      this.database
    );
    return result.rows[0] ? this.hydrate(result.rows[0]) : null;
  }

  async getPublished(uuid: string) {
    const result = await sql<Row>`SELECT b.*,NULL AS membership_role FROM b2b_businesses b
      WHERE b.uuid=${uuid} AND b.status='published' LIMIT 1`.execute(this.database);
    return result.rows[0] ? this.hydrate(result.rows[0]) : null;
  }

  async create(
    input: BusinessDirectoryInput,
    actorEmail: string,
    eventFactory: (record: BusinessDirectoryRecord) => BusinessDirectoryEvent
  ) {
    return this.database.transaction().execute(async (transaction) => {
      const uuid = randomUUID();
      const inserted = await sql`INSERT INTO b2b_businesses
        (uuid,legal_name,public_name,kind,description,city,country,website)
        VALUES (${uuid},${input.legalName},${input.publicName},${input.kind},${input.description},${input.city},${input.country},${input.website})`.execute(
        transaction
      );
      const businessId = Number(inserted.insertId);
      await sql`INSERT INTO b2b_business_memberships (uuid,business_id,user_email,role)
        VALUES (${randomUUID()},${businessId},${actorEmail},'owner')`.execute(transaction);
      await this.replaceDetails(transaction, businessId, input);
      const record = await this.getFromTransaction(transaction, uuid, actorEmail);
      await insertOutbox(transaction, eventFactory(record));
      return record;
    });
  }

  async update(
    uuid: string,
    input: BusinessDirectoryInput,
    actorEmail: string,
    eventFactory: (record: BusinessDirectoryRecord) => BusinessDirectoryEvent
  ) {
    return this.database.transaction().execute(async (transaction) => {
      const owned = await ownedBusiness(transaction, uuid, actorEmail, ["owner", "manager"]);
      if (!owned) return null;
      await sql`UPDATE b2b_businesses SET legal_name=${input.legalName},public_name=${input.publicName},kind=${input.kind},description=${input.description},city=${input.city},country=${input.country},website=${input.website} WHERE id=${owned.id}`.execute(
        transaction
      );
      await this.replaceDetails(transaction, owned.id, input);
      const record = await this.getFromTransaction(transaction, uuid, actorEmail);
      await insertOutbox(transaction, eventFactory(record));
      return record;
    });
  }

  async publish(
    uuid: string,
    actorEmail: string,
    eventFactory: (record: BusinessDirectoryRecord) => BusinessDirectoryEvent
  ) {
    return this.database.transaction().execute(async (transaction) => {
      const owned = await ownedBusiness(transaction, uuid, actorEmail, ["owner", "manager"]);
      if (!owned) return null;
      await sql`UPDATE b2b_businesses SET status='published' WHERE id=${owned.id}`.execute(
        transaction
      );
      const record = await this.getFromTransaction(transaction, uuid, actorEmail);
      await insertOutbox(transaction, eventFactory(record));
      return record;
    });
  }

  private async replaceDetails(
    transaction: Transaction<TradesDatabase>,
    businessId: number,
    input: BusinessDirectoryInput
  ) {
    await sql`DELETE FROM b2b_business_capabilities WHERE business_id=${businessId}`.execute(
      transaction
    );
    await sql`DELETE FROM b2b_business_markets WHERE business_id=${businessId}`.execute(
      transaction
    );
    for (const capability of input.capabilities) {
      await sql`INSERT INTO b2b_business_capabilities (business_id,capability) VALUES (${businessId},${capability})`.execute(
        transaction
      );
    }
    for (const market of input.markets) {
      await sql`INSERT INTO b2b_business_markets (business_id,market) VALUES (${businessId},${market})`.execute(
        transaction
      );
    }
  }

  private async getFromTransaction(
    transaction: Transaction<TradesDatabase>,
    uuid: string,
    actorEmail: string
  ) {
    const result = await sql<Row>`SELECT b.*,m.role AS membership_role FROM b2b_businesses b
      INNER JOIN b2b_business_memberships m ON m.business_id=b.id
      WHERE b.uuid=${uuid} AND m.user_email=${actorEmail} AND m.status='active' LIMIT 1`.execute(
      transaction
    );
    return hydrateRecord(transaction, result.rows[0]!);
  }

  private hydrate(row: Row) {
    return hydrateRecord(this.database, row);
  }
}

async function ownedBusiness(
  database: Kysely<TradesDatabase> | Transaction<TradesDatabase>,
  uuid: string,
  actorEmail: string,
  roles: MembershipRole[]
) {
  const result = await sql<{ id: number }>`SELECT b.id FROM b2b_businesses b
    INNER JOIN b2b_business_memberships m ON m.business_id=b.id
    WHERE b.uuid=${uuid} AND m.user_email=${actorEmail} AND m.status='active' AND m.role IN (${sql.join(roles)}) LIMIT 1`.execute(
    database
  );
  return result.rows[0] ?? null;
}

async function hydrateRecord(
  database: Kysely<TradesDatabase>,
  row: Row
): Promise<BusinessDirectoryRecord> {
  const capabilities = await sql<{
    capability: string;
  }>`SELECT capability FROM b2b_business_capabilities WHERE business_id=${row.id} ORDER BY capability`.execute(
    database
  );
  const markets = await sql<{
    market: string;
  }>`SELECT market FROM b2b_business_markets WHERE business_id=${row.id} ORDER BY market`.execute(
    database
  );
  return {
    capabilities: capabilities.rows.map((item) => item.capability),
    city: row.city,
    country: row.country,
    createdAt: new Date(row.created_at).toISOString(),
    description: row.description,
    id: row.id,
    kind: row.kind,
    legalName: row.legal_name,
    markets: markets.rows.map((item) => item.market),
    membershipRole: row.membership_role,
    publicName: row.public_name,
    status: row.status,
    uuid: row.uuid,
    verificationState: row.verification_state,
    website: row.website
  };
}

async function insertOutbox(
  transaction: Transaction<TradesDatabase>,
  event: BusinessDirectoryEvent
) {
  await sql`INSERT INTO b2b_queue_outbox
    (uuid,queue_name,job_name,idempotency_key,payload_json,status,available_at)
    VALUES (${outboxUuid()},'b2b.directory',${event.eventName},${`${event.eventName}:${event.payload.businessUuid}:${event.occurredAt}`},${JSON.stringify(event)},'pending',CURRENT_TIMESTAMP)`.execute(
    transaction
  );
}

function outboxUuid() {
  return randomUUID().replaceAll("-", "").slice(0, 32);
}
