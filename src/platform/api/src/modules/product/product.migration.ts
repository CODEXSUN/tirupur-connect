import { sql, type Kysely } from "kysely";
import type { TradesDatabase } from "../../database/schema.js";
export async function migrateProductModule(database: Kysely<TradesDatabase>) {
  await sql
    .raw(
      `CREATE TABLE IF NOT EXISTS b2b_products (id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,uuid CHAR(8) NOT NULL,subcategory_id INT NOT NULL,name VARCHAR(180) NOT NULL,description TEXT NOT NULL,image_path VARCHAR(500) NOT NULL,minimum_price DECIMAL(18,2) NOT NULL,maximum_price DECIMAL(18,2) NOT NULL,currency CHAR(3) NOT NULL,minimum_order_quantity DECIMAL(18,3) NOT NULL,unit VARCHAR(40) NOT NULL,status ENUM('active','suspended') NOT NULL DEFAULT 'active',deleted_at DATETIME NULL,created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,UNIQUE KEY b2b_products_uuid_unique(uuid),UNIQUE KEY b2b_products_parent_name_unique(subcategory_id,name),KEY b2b_products_list_index(subcategory_id,status,deleted_at,name),CONSTRAINT b2b_products_subcategory_fk FOREIGN KEY(subcategory_id) REFERENCES b2b_product_subcategories(id)) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    )
    .execute(database);
}
