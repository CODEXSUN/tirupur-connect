import { randomBytes } from "node:crypto";
import { sql, type Kysely } from "kysely";
import type { TradesDatabase } from "../../database/schema.js";
import type {
  ProductCategoryInput,
  ProductCategoryRecord,
  ProductCategoryStatus
} from "./product-category.types.js";
type Row = {
  id: number;
  uuid: string;
  name: string;
  description: string;
  image_path: string;
  status: ProductCategoryStatus;
  created_at: Date | string;
};
export class ProductCategoryRepository {
  constructor(private readonly database: Kysely<TradesDatabase>) {}
  async list() {
    const result =
      await sql<Row>`SELECT id,uuid,name,description,image_path,status,created_at FROM b2b_product_categories WHERE deleted_at IS NULL ORDER BY name`.execute(
        this.database
      );
    return result.rows.map(map);
  }
  async get(uuid: string) {
    const result =
      await sql<Row>`SELECT id,uuid,name,description,image_path,status,created_at FROM b2b_product_categories WHERE uuid=${uuid} AND deleted_at IS NULL LIMIT 1`.execute(
        this.database
      );
    return result.rows[0] ? map(result.rows[0]) : null;
  }
  async create(input: ProductCategoryInput) {
    const uuid = randomBytes(4).toString("hex");
    await sql`INSERT INTO b2b_product_categories (uuid,name,description,image_path) VALUES (${uuid},${input.name},${input.description},${input.imagePath})`.execute(
      this.database
    );
    return this.get(uuid);
  }
  async update(uuid: string, input: ProductCategoryInput) {
    const result =
      await sql`UPDATE b2b_product_categories SET name=${input.name},description=${input.description},image_path=${input.imagePath} WHERE uuid=${uuid} AND deleted_at IS NULL`.execute(
        this.database
      );
    return Number(result.numAffectedRows) > 0 ? this.get(uuid) : null;
  }
  async setStatus(uuid: string, status: ProductCategoryStatus) {
    const result =
      await sql`UPDATE b2b_product_categories SET status=${status} WHERE uuid=${uuid} AND deleted_at IS NULL`.execute(
        this.database
      );
    return Number(result.numAffectedRows) > 0;
  }
  async remove(uuid: string) {
    const result =
      await sql`UPDATE b2b_product_categories SET deleted_at=CURRENT_TIMESTAMP WHERE uuid=${uuid} AND deleted_at IS NULL`.execute(
        this.database
      );
    return Number(result.numAffectedRows) > 0;
  }
}
function map(row: Row): ProductCategoryRecord {
  return {
    createdAt: new Date(row.created_at).toISOString(),
    description: row.description,
    id: row.id,
    imagePath: row.image_path,
    name: row.name,
    status: row.status,
    uuid: row.uuid
  };
}
