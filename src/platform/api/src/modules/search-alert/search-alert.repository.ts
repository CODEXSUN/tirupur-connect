import { randomBytes } from "node:crypto";
import { sql, type Kysely } from "kysely";
import type { TradesDatabase } from "../../database/schema.js";
import type {
  SearchAlertCreatedEvent,
  SearchAlertInput,
  SearchAlertRecord,
  SearchAlertStatus
} from "./search-alert.types.js";
import { searchAlertScanJob } from "./search-alert.worker.js";
type Row = {
  id: number;
  uuid: string;
  actor_email: string;
  name: string;
  product: string;
  market: string;
  frequency: "instant" | "daily" | "weekly";
  status: SearchAlertStatus;
  created_at: Date | string;
};
export class SearchAlertRepository {
  constructor(private readonly database: Kysely<TradesDatabase>) {}
  async list(actorEmail: string) {
    const result =
      await sql<Row>`SELECT id,uuid,actor_email,name,product,market,frequency,status,created_at FROM b2b_search_alerts WHERE actor_email=${actorEmail} AND deleted_at IS NULL ORDER BY created_at DESC`.execute(
        this.database
      );
    return result.rows.map(map);
  }
  async create(
    input: SearchAlertInput,
    actorEmail: string,
    eventFactory: (record: SearchAlertRecord) => SearchAlertCreatedEvent
  ) {
    return this.database.transaction().execute(async (transaction) => {
      const uuid = randomBytes(4).toString("hex");
      const result =
        await sql`INSERT INTO b2b_search_alerts (uuid,actor_email,name,product,market,frequency,status) VALUES (${uuid},${actorEmail},${input.name},${input.product},${input.market},${input.frequency},'active')`.execute(
          transaction
        );
      const selected =
        await sql<Row>`SELECT id,uuid,actor_email,name,product,market,frequency,status,created_at FROM b2b_search_alerts WHERE id=${Number(result.insertId)}`.execute(
          transaction
        );
      const record = map(selected.rows[0]!);
      const job = searchAlertScanJob(eventFactory(record));
      await sql`INSERT INTO b2b_queue_outbox (uuid,queue_name,job_name,idempotency_key,payload_json,status,available_at) VALUES (${randomBytes(4).toString("hex")},'b2b.search-alerts',${job.eventName},${job.idempotencyKey},${JSON.stringify(job)},'pending',CURRENT_TIMESTAMP)`.execute(
        transaction
      );
      return record;
    });
  }
  async setStatus(uuid: string, actorEmail: string, status: SearchAlertStatus) {
    const result =
      await sql`UPDATE b2b_search_alerts SET status=${status} WHERE uuid=${uuid} AND actor_email=${actorEmail} AND deleted_at IS NULL`.execute(
        this.database
      );
    return Number(result.numAffectedRows) > 0;
  }
  async remove(uuid: string, actorEmail: string) {
    const result =
      await sql`UPDATE b2b_search_alerts SET deleted_at=CURRENT_TIMESTAMP WHERE uuid=${uuid} AND actor_email=${actorEmail} AND deleted_at IS NULL`.execute(
        this.database
      );
    return Number(result.numAffectedRows) > 0;
  }
}
function map(row: Row): SearchAlertRecord {
  return {
    actorEmail: row.actor_email,
    createdAt: new Date(row.created_at).toISOString(),
    frequency: row.frequency,
    id: row.id,
    market: row.market,
    name: row.name,
    product: row.product,
    status: row.status,
    uuid: row.uuid
  };
}
