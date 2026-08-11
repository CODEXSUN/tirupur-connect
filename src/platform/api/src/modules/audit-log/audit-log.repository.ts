import { randomUUID } from "node:crypto";
import { sql, type Kysely } from "kysely";
import type { TradesDatabase } from "../../database/schema.js";
import type { AuditLogInput, AuditLogRecord } from "./audit-log.types.js";
type Row = {
  id: number;
  uuid: string;
  actor_email: string;
  module_key: string;
  action: string;
  record_id: string;
  record_uuid: string;
  record_label: string;
  created_at: Date | string;
};
export class AuditLogRepository {
  constructor(private readonly database: Kysely<TradesDatabase>) {}
  async append(input: AuditLogInput) {
    await sql`INSERT INTO platform_audit_log (uuid,actor_email,module_key,action,record_id,record_uuid,record_label) VALUES (${randomUUID()},${input.actorEmail},${input.moduleKey},${input.action},${String(input.recordId ?? "")},${input.recordUuid ?? ""},${input.recordLabel ?? ""})`.execute(
      this.database
    );
  }
  async list(limit = 100) {
    const result =
      await sql<Row>`SELECT * FROM platform_audit_log ORDER BY created_at DESC LIMIT ${limit}`.execute(
        this.database
      );
    return result.rows.map(map);
  }
}
function map(row: Row): AuditLogRecord {
  return {
    id: row.id,
    uuid: row.uuid,
    actorEmail: row.actor_email,
    moduleKey: row.module_key,
    action: row.action,
    recordId: row.record_id,
    recordUuid: row.record_uuid,
    recordLabel: row.record_label,
    createdAt: new Date(row.created_at).toISOString()
  };
}
