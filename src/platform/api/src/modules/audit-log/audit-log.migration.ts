import { sql, type Kysely } from "kysely";
import type { TradesDatabase } from "../../database/schema.js";
export async function migrateAuditLogModule(database: Kysely<TradesDatabase>) {
  await sql
    .raw(
      `CREATE TABLE IF NOT EXISTS platform_audit_log (id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,uuid VARCHAR(36) NOT NULL,actor_email VARCHAR(254) NOT NULL,module_key VARCHAR(160) NOT NULL,action VARCHAR(80) NOT NULL,record_id VARCHAR(80) NOT NULL DEFAULT '',record_uuid VARCHAR(80) NOT NULL DEFAULT '',record_label VARCHAR(320) NOT NULL DEFAULT '',created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,UNIQUE KEY platform_audit_log_uuid_unique(uuid),KEY platform_audit_log_lookup_index(module_key,created_at),KEY platform_audit_log_actor_index(actor_email,created_at)) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    )
    .execute(database);
}
