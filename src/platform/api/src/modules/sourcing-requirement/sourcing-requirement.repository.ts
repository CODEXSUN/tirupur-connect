import { randomBytes } from "node:crypto";
import { sql, type Kysely } from "kysely";
import type { TradesDatabase } from "../../database/schema.js";
import type {
  RequirementCreatedEvent,
  SourcingRequirementInput,
  SourcingRequirementRecord,
  SourcingRequirementStatus
} from "./sourcing-requirement.types.js";
import { requirementMatchJob } from "./sourcing-requirement.worker.js";

type Row = {
  id: number;
  uuid: string;
  title: string;
  category: string;
  description: string;
  quantity: number | string;
  destination: string;
  target_date: Date | string;
  status: SourcingRequirementStatus;
  buyer_email: string;
  created_at: Date | string;
};

export class SourcingRequirementRepository {
  constructor(private readonly database: Kysely<TradesDatabase>) {}
  async list(actorEmail: string, all = false) {
    const result =
      await sql<Row>`SELECT id,uuid,title,category,description,quantity,destination,target_date,status,buyer_email,created_at FROM b2b_sourcing_requirements WHERE (${all} OR buyer_email=${actorEmail}) ORDER BY created_at DESC`.execute(
        this.database
      );
    return result.rows.map(mapRow);
  }
  async create(
    input: SourcingRequirementInput,
    buyerEmail: string,
    eventFactory: (record: SourcingRequirementRecord) => RequirementCreatedEvent
  ) {
    return this.database.transaction().execute(async (transaction) => {
      const uuid = randomBytes(4).toString("hex");
      const inserted =
        await sql`INSERT INTO b2b_sourcing_requirements (uuid,title,category,description,quantity,destination,target_date,status,buyer_email) VALUES (${uuid},${input.title},${input.category},${input.description},${input.quantity},${input.destination},${input.targetDate},'live',${buyerEmail})`.execute(
          transaction
        );
      const id = Number(inserted.insertId);
      const selected =
        await sql<Row>`SELECT id,uuid,title,category,description,quantity,destination,target_date,status,buyer_email,created_at FROM b2b_sourcing_requirements WHERE id=${id}`.execute(
          transaction
        );
      const record = mapRow(selected.rows[0]!);
      const event = eventFactory(record);
      const job = requirementMatchJob(event);
      await sql`INSERT INTO b2b_queue_outbox (uuid,queue_name,job_name,idempotency_key,payload_json,status,available_at) VALUES (${randomBytes(4).toString("hex")},'b2b.matchmaking',${event.eventName},${job.idempotencyKey},${JSON.stringify(job)},'pending',CURRENT_TIMESTAMP)`.execute(
        transaction
      );
      return record;
    });
  }
}
function mapRow(row: Row): SourcingRequirementRecord {
  return {
    buyerEmail: row.buyer_email,
    category: row.category,
    createdAt: new Date(row.created_at).toISOString(),
    description: row.description,
    destination: row.destination,
    id: row.id,
    quantity: Number(row.quantity),
    status: row.status,
    targetDate: new Date(row.target_date).toISOString().slice(0, 10),
    title: row.title,
    uuid: row.uuid
  };
}
