import { sql, type Kysely } from "kysely";
import type { TradesDatabase } from "../../database/schema.js";

export const businessDirectoryMigration = {
  key: "b2b.business-directory",
  description: "Organizations, memberships, profiles, facilities, and capabilities."
};

export async function migrateBusinessDirectoryModule(database: Kysely<TradesDatabase>) {
  await sql
    .raw(
      `CREATE TABLE IF NOT EXISTS b2b_businesses (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    uuid VARCHAR(36) NOT NULL,
    legal_name VARCHAR(180) NOT NULL,
    public_name VARCHAR(180) NOT NULL,
    kind ENUM('buyer','supplier','both') NOT NULL,
    description TEXT NOT NULL,
    city VARCHAR(120) NOT NULL,
    country VARCHAR(120) NOT NULL,
    website VARCHAR(320) NOT NULL DEFAULT '',
    status ENUM('draft','published','suspended') NOT NULL DEFAULT 'draft',
    verification_state ENUM('unverified','basic_verified','business_verified','capability_verified','fully_verified') NOT NULL DEFAULT 'unverified',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY b2b_businesses_uuid_unique(uuid),
    KEY b2b_businesses_discovery_index(status,kind,country,city)
  ) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    )
    .execute(database);
  await sql
    .raw(
      `CREATE TABLE IF NOT EXISTS b2b_business_memberships (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    uuid VARCHAR(36) NOT NULL,
    business_id INT NOT NULL,
    user_email VARCHAR(254) NOT NULL,
    role ENUM('owner','manager','member') NOT NULL,
    status ENUM('active','inactive') NOT NULL DEFAULT 'active',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY b2b_business_memberships_uuid_unique(uuid),
    UNIQUE KEY b2b_business_memberships_member_unique(business_id,user_email),
    KEY b2b_business_memberships_actor_index(user_email,status),
    CONSTRAINT b2b_business_memberships_business_fk FOREIGN KEY (business_id) REFERENCES b2b_businesses(id)
  ) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    )
    .execute(database);
  await sql
    .raw(
      `CREATE TABLE IF NOT EXISTS b2b_business_capabilities (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    business_id INT NOT NULL,
    capability VARCHAR(120) NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY b2b_business_capabilities_unique(business_id,capability),
    CONSTRAINT b2b_business_capabilities_business_fk FOREIGN KEY (business_id) REFERENCES b2b_businesses(id) ON DELETE CASCADE
  ) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    )
    .execute(database);
  await sql
    .raw(
      `CREATE TABLE IF NOT EXISTS b2b_business_markets (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    business_id INT NOT NULL,
    market VARCHAR(120) NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY b2b_business_markets_unique(business_id,market),
    CONSTRAINT b2b_business_markets_business_fk FOREIGN KEY (business_id) REFERENCES b2b_businesses(id) ON DELETE CASCADE
  ) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    )
    .execute(database);
}
