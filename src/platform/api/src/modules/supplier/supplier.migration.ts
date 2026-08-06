import { sql, type Kysely } from "kysely";
import type { TradesDatabase } from "../../database/schema.js";
export const supplierMigration = {
  key: "b2b.supplier",
  description: "Verified Tirupur supplier directory."
};
export async function migrateSupplierModule(database: Kysely<TradesDatabase>) {
  await sql
    .raw(
      `CREATE TABLE IF NOT EXISTS b2b_suppliers (id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,uuid CHAR(8) NOT NULL,name VARCHAR(160) NOT NULL,specialty VARCHAR(240) NOT NULL,market VARCHAR(160) NOT NULL,markets_json JSON NOT NULL,capabilities_json JSON NOT NULL,capacity VARCHAR(80) NOT NULL,capacity_value INT NOT NULL,established_year CHAR(4) NOT NULL,moq VARCHAR(80) NOT NULL,lead_time VARCHAR(80) NOT NULL,certifications_json JSON NOT NULL,status VARCHAR(24) NOT NULL DEFAULT 'active',created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,UNIQUE KEY b2b_suppliers_uuid_unique(uuid),UNIQUE KEY b2b_suppliers_name_unique(name),KEY b2b_suppliers_status_name_index(status,name)) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    )
    .execute(database);
}
