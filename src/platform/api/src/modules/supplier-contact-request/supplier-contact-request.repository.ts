import { randomBytes } from "node:crypto";
import { sql, type Kysely } from "kysely";
import type { TradesDatabase } from "../../database/schema.js";
import { supplierContactNotificationJob } from "./supplier-contact-request.worker.js";
import type {
  SupplierContactRequestInput,
  SupplierContactRequestRecord,
  SupplierContactRequestedEvent
} from "./supplier-contact-request.types.js";
type Row = {
  id: number;
  uuid: string;
  supplier_uuid: string;
  kind: "enquiry" | "callback";
  name: string;
  email: string;
  company: string;
  phone: string;
  product: string | null;
  quantity: string | null;
  target_market: string | null;
  delivery_date: Date | string | null;
  callback_date: Date | string | null;
  callback_time: string | null;
  details: string;
  actor_email: string;
  status: "submitted" | "contacted" | "closed";
  created_at: Date | string;
};
export class SupplierContactRequestRepository {
  constructor(private readonly database: Kysely<TradesDatabase>) {}
  async create(
    input: SupplierContactRequestInput,
    actorEmail: string,
    eventFactory: (record: SupplierContactRequestRecord) => SupplierContactRequestedEvent
  ) {
    return this.database.transaction().execute(async (transaction) => {
      const uuid = randomBytes(4).toString("hex");
      const result =
        await sql`INSERT INTO b2b_supplier_contact_requests (uuid,supplier_uuid,kind,name,email,company,phone,product,quantity,target_market,delivery_date,callback_date,callback_time,details,actor_email,status) VALUES (${uuid},${input.supplierUuid},${input.kind},${input.name},${input.email},${input.company},${input.phone},${input.product ?? null},${input.quantity ?? null},${input.targetMarket ?? null},${input.deliveryDate ?? null},${input.callbackDate ?? null},${input.callbackTime ?? null},${input.details},${actorEmail},'submitted')`.execute(
          transaction
        );
      const selected =
        await sql<Row>`SELECT id,uuid,supplier_uuid,kind,name,email,company,phone,product,quantity,target_market,delivery_date,callback_date,callback_time,details,actor_email,status,created_at FROM b2b_supplier_contact_requests WHERE id=${Number(result.insertId)}`.execute(
          transaction
        );
      const record = mapRow(selected.rows[0]!);
      const job = supplierContactNotificationJob(eventFactory(record));
      await sql`INSERT INTO b2b_queue_outbox (uuid,queue_name,job_name,idempotency_key,payload_json,status,available_at) VALUES (${randomBytes(4).toString("hex")},'b2b.supplier-contact',${job.eventName},${job.idempotencyKey},${JSON.stringify(job)},'pending',CURRENT_TIMESTAMP)`.execute(
        transaction
      );
      return record;
    });
  }
}
function date(value: Date | string | null) {
  return value ? new Date(value).toISOString().slice(0, 10) : undefined;
}
function mapRow(row: Row): SupplierContactRequestRecord {
  return {
    actorEmail: row.actor_email,
    ...(date(row.callback_date) ? { callbackDate: date(row.callback_date) } : {}),
    ...(row.callback_time ? { callbackTime: row.callback_time } : {}),
    company: row.company,
    createdAt: new Date(row.created_at).toISOString(),
    ...(date(row.delivery_date) ? { deliveryDate: date(row.delivery_date) } : {}),
    details: row.details,
    email: row.email,
    id: row.id,
    kind: row.kind,
    name: row.name,
    phone: row.phone,
    ...(row.product ? { product: row.product } : {}),
    ...(row.quantity ? { quantity: row.quantity } : {}),
    status: row.status,
    supplierUuid: row.supplier_uuid,
    ...(row.target_market ? { targetMarket: row.target_market } : {}),
    uuid: row.uuid
  };
}
