import { sql, type Kysely } from "kysely";
import type { TradesDatabase } from "../../database/schema.js";
export const supplierContactRequestMigration = {
  key: "b2b.supplier-contact-request",
  description: "Buyer enquiries and callback requests with durable delivery outbox."
};
export async function migrateSupplierContactRequestModule(database: Kysely<TradesDatabase>) {
  await sql
    .raw(
      `CREATE TABLE IF NOT EXISTS b2b_supplier_contact_requests (id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,uuid CHAR(8) NOT NULL,supplier_uuid CHAR(8) NOT NULL,kind VARCHAR(24) NOT NULL,name VARCHAR(160) NOT NULL,email VARCHAR(254) NOT NULL,company VARCHAR(180) NOT NULL,phone VARCHAR(80) NOT NULL,product VARCHAR(180) NULL,quantity VARCHAR(120) NULL,target_market VARCHAR(160) NULL,delivery_date DATE NULL,callback_date DATE NULL,callback_time VARCHAR(80) NULL,details TEXT NOT NULL,actor_email VARCHAR(254) NOT NULL,status VARCHAR(24) NOT NULL DEFAULT 'submitted',created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,UNIQUE KEY b2b_supplier_contact_requests_uuid_unique(uuid),KEY b2b_supplier_contact_requests_actor_index(actor_email,created_at),KEY b2b_supplier_contact_requests_supplier_index(supplier_uuid,status,created_at)) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    )
    .execute(database);
}
