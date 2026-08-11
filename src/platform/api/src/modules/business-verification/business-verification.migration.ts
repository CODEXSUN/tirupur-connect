import { sql, type Kysely } from "kysely";
import type { TradesDatabase } from "../../database/schema.js";

export const businessVerificationMigration = {
  key: "b2b.business-verification",
  description: "Evidence-backed business verification applications and decisions."
};

export async function migrateBusinessVerificationModule(database: Kysely<TradesDatabase>) {
  await sql
    .raw(
      `CREATE TABLE IF NOT EXISTS b2b_verification_applications (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY, uuid VARCHAR(36) NOT NULL, business_id INT NOT NULL,
    requested_state ENUM('basic_verified','business_verified','capability_verified','fully_verified') NOT NULL,
    status ENUM('draft','submitted','under_review','approved','rejected') NOT NULL DEFAULT 'submitted',
    submitted_by VARCHAR(254) NOT NULL, reviewer_email VARCHAR(254) NOT NULL DEFAULT '', decision_note TEXT NOT NULL,
    decided_at DATETIME NULL, created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY b2b_verification_applications_uuid_unique(uuid),
    KEY b2b_verification_applications_review_index(status,created_at),
    KEY b2b_verification_applications_business_index(business_id,created_at),
    CONSTRAINT b2b_verification_applications_business_fk FOREIGN KEY (business_id) REFERENCES b2b_businesses(id)
  ) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    )
    .execute(database);
  await sql
    .raw(
      `CREATE TABLE IF NOT EXISTS b2b_verification_evidence (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY, uuid VARCHAR(36) NOT NULL, application_id INT NOT NULL,
    kind ENUM('business_registration','tax_registration','factory_address','certification','export_record') NOT NULL,
    reference_value VARCHAR(320) NOT NULL, file_path VARCHAR(500) NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY b2b_verification_evidence_uuid_unique(uuid),
    CONSTRAINT b2b_verification_evidence_application_fk FOREIGN KEY (application_id) REFERENCES b2b_verification_applications(id) ON DELETE CASCADE
  ) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    )
    .execute(database);
}
