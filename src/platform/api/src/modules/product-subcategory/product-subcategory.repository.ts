import { randomBytes } from "node:crypto";
import { sql, type Kysely } from "kysely";
import type { TradesDatabase } from "../../database/schema.js";
import type {
  ProductSubcategoryInput,
  ProductSubcategoryRecord
} from "./product-subcategory.types.js";
type Row = {
  id: number;
  uuid: string;
  category_uuid: string;
  name: string;
  description: string;
  image_path: string;
  status: "active" | "suspended";
  created_at: Date | string;
  product_count: number | string;
};
export class ProductSubcategoryRepository {
  constructor(private readonly database: Kysely<TradesDatabase>) {}
  async list(categoryUuid: string) {
    const result =
      await sql<Row>`SELECT s.id,s.uuid,c.uuid AS category_uuid,s.name,s.description,s.image_path,s.status,s.created_at,(SELECT COUNT(*) FROM b2b_products p WHERE p.subcategory_id=s.id AND p.deleted_at IS NULL) AS product_count FROM b2b_product_subcategories s INNER JOIN b2b_product_categories c ON c.id=s.category_id WHERE c.uuid=${categoryUuid} AND c.deleted_at IS NULL AND s.deleted_at IS NULL ORDER BY s.name`.execute(
        this.database
      );
    return result.rows.map(map);
  }
  async get(uuid: string) {
    const r =
      await sql<Row>`SELECT s.id,s.uuid,c.uuid AS category_uuid,s.name,s.description,s.image_path,s.status,s.created_at,(SELECT COUNT(*) FROM b2b_products p WHERE p.subcategory_id=s.id AND p.deleted_at IS NULL) AS product_count FROM b2b_product_subcategories s INNER JOIN b2b_product_categories c ON c.id=s.category_id WHERE s.uuid=${uuid} AND s.deleted_at IS NULL LIMIT 1`.execute(
        this.database
      );
    return r.rows[0] ? map(r.rows[0]) : null;
  }
  async create(input: ProductSubcategoryInput) {
    const uuid = randomBytes(4).toString("hex");
    const r =
      await sql`INSERT INTO b2b_product_subcategories (uuid,category_id,name,description,image_path) SELECT ${uuid},id,${input.name},${input.description},${input.imagePath} FROM b2b_product_categories WHERE uuid=${input.categoryUuid} AND deleted_at IS NULL`.execute(
        this.database
      );
    return Number(r.numAffectedRows) > 0 ? this.get(uuid) : null;
  }
  async update(uuid: string, input: ProductSubcategoryInput) {
    const r =
      await sql`UPDATE b2b_product_subcategories s INNER JOIN b2b_product_categories c ON c.uuid=${input.categoryUuid} AND c.deleted_at IS NULL SET s.category_id=c.id,s.name=${input.name},s.description=${input.description},s.image_path=${input.imagePath} WHERE s.uuid=${uuid} AND s.deleted_at IS NULL`.execute(
        this.database
      );
    return Number(r.numAffectedRows) > 0 ? this.get(uuid) : null;
  }
  async status(uuid: string, status: "active" | "suspended") {
    const r =
      await sql`UPDATE b2b_product_subcategories SET status=${status} WHERE uuid=${uuid} AND deleted_at IS NULL`.execute(
        this.database
      );
    return Number(r.numAffectedRows) > 0;
  }
  async remove(uuid: string) {
    const r =
      await sql`UPDATE b2b_product_subcategories SET deleted_at=CURRENT_TIMESTAMP WHERE uuid=${uuid} AND deleted_at IS NULL`.execute(
        this.database
      );
    return Number(r.numAffectedRows) > 0;
  }
}
function map(row: Row): ProductSubcategoryRecord {
  return {
    categoryUuid: row.category_uuid,
    createdAt: new Date(row.created_at).toISOString(),
    description: row.description,
    id: row.id,
    imagePath: row.image_path,
    name: row.name,
    productCount: Number(row.product_count),
    status: row.status,
    uuid: row.uuid
  };
}
