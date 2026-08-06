import { sql, type Kysely } from "kysely";
import type { TradesDatabase } from "../../database/schema.js";
export async function migrateProductCategoryModule(database: Kysely<TradesDatabase>) {
  await sql
    .raw(
      `CREATE TABLE IF NOT EXISTS b2b_product_categories (id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,uuid CHAR(8) NOT NULL,name VARCHAR(140) NOT NULL,description VARCHAR(300) NOT NULL,image_path VARCHAR(500) NOT NULL,status VARCHAR(24) NOT NULL DEFAULT 'active',deleted_at DATETIME NULL,created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,UNIQUE KEY b2b_product_categories_uuid_unique(uuid),UNIQUE KEY b2b_product_categories_name_unique(name),KEY b2b_product_categories_list_index(status,deleted_at,name)) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    )
    .execute(database);
}
