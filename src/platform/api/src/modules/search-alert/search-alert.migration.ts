import { sql, type Kysely } from "kysely";
import type { TradesDatabase } from "../../database/schema.js";
export const searchAlertMigration = {
  key: "b2b.search-alert",
  description: "Persisted buyer marketplace alerts and durable scan jobs."
};
export async function migrateSearchAlertModule(database: Kysely<TradesDatabase>) {
  await sql
    .raw(
      `CREATE TABLE IF NOT EXISTS b2b_search_alerts (id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,uuid CHAR(8) NOT NULL,actor_email VARCHAR(254) NOT NULL,name VARCHAR(160) NOT NULL,product VARCHAR(180) NOT NULL,market VARCHAR(120) NOT NULL,frequency VARCHAR(24) NOT NULL,status VARCHAR(24) NOT NULL DEFAULT 'active',created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,UNIQUE KEY b2b_search_alerts_uuid_unique(uuid),UNIQUE KEY b2b_search_alerts_actor_name_unique(actor_email,name),KEY b2b_search_alerts_scan_index(status,frequency,updated_at)) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    )
    .execute(database);
  await sql
    .raw(
      "ALTER TABLE b2b_search_alerts ADD COLUMN IF NOT EXISTS deleted_at DATETIME NULL AFTER updated_at"
    )
    .execute(database);
}
