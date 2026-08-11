import { sql, type Kysely } from "kysely";
import type { TradesDatabase } from "../../database/schema.js";
export async function migrateProductSubcategoryModule(database: Kysely<TradesDatabase>) {
  await sql
    .raw(
      `CREATE TABLE IF NOT EXISTS b2b_product_subcategories (id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,uuid CHAR(8) NOT NULL,category_id INT NOT NULL,name VARCHAR(140) NOT NULL,description VARCHAR(500) NOT NULL,image_path VARCHAR(500) NOT NULL,status ENUM('active','suspended') NOT NULL DEFAULT 'active',deleted_at DATETIME NULL,created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,UNIQUE KEY b2b_product_subcategories_uuid_unique(uuid),UNIQUE KEY b2b_product_subcategories_parent_name_unique(category_id,name),KEY b2b_product_subcategories_list_index(category_id,status,deleted_at,name),CONSTRAINT b2b_product_subcategories_category_fk FOREIGN KEY (category_id) REFERENCES b2b_product_categories(id)) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    )
    .execute(database);
}
