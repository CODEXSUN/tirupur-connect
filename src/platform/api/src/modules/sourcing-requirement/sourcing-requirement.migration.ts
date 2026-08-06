import { sql, type Kysely } from "kysely";
import type { TradesDatabase } from "../../database/schema.js";
export const sourcingRequirementMigration = {
  key: "b2b.sourcing-requirement",
  description: "Buyer sourcing requirements and durable matchmaking outbox."
};
export async function migrateSourcingRequirementModule(database: Kysely<TradesDatabase>) {
  await sql
    .raw(
      `CREATE TABLE IF NOT EXISTS b2b_sourcing_requirements (id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,uuid VARCHAR(32) NOT NULL,title VARCHAR(180) NOT NULL,category VARCHAR(120) NOT NULL,description TEXT NOT NULL,quantity DECIMAL(18,3) NOT NULL,destination VARCHAR(160) NOT NULL,target_date DATE NOT NULL,status ENUM('draft','live','closed') NOT NULL DEFAULT 'draft',buyer_email VARCHAR(254) NOT NULL,created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,UNIQUE KEY b2b_sourcing_requirements_uuid_unique(uuid),KEY b2b_sourcing_requirements_market_index(status,category,target_date),KEY b2b_sourcing_requirements_buyer_index(buyer_email,created_at)) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    )
    .execute(database);
  await sql
    .raw(
      `CREATE TABLE IF NOT EXISTS b2b_queue_outbox (id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,uuid VARCHAR(32) NOT NULL,queue_name VARCHAR(120) NOT NULL,job_name VARCHAR(160) NOT NULL,idempotency_key VARCHAR(190) NOT NULL,payload_json JSON NOT NULL,status ENUM('pending','running','completed','failed','dead-lettered') NOT NULL DEFAULT 'pending',attempts INT NOT NULL DEFAULT 0,available_at DATETIME NOT NULL,locked_at DATETIME NULL,completed_at DATETIME NULL,last_error TEXT NULL,created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,UNIQUE KEY b2b_queue_outbox_uuid_unique(uuid),UNIQUE KEY b2b_queue_outbox_idempotency_unique(idempotency_key),KEY b2b_queue_outbox_delivery_index(status,available_at)) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    )
    .execute(database);
}
