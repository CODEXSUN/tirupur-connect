import { randomBytes } from "node:crypto";
import { sql, type Kysely } from "kysely";
import type { TradesDatabase } from "../../database/schema.js";
import type { ProductInput, ProductRecord } from "./product.types.js";
type Row = {
  id: number;
  uuid: string;
  subcategory_uuid: string;
  name: string;
  description: string;
  image_path: string;
  minimum_price: number | string;
  maximum_price: number | string;
  currency: string;
  minimum_order_quantity: number | string;
  unit: string;
  status: "active" | "suspended";
  created_at: Date | string;
};
export class ProductRepository {
  constructor(private readonly database: Kysely<TradesDatabase>) {}
  async list(subcategoryUuid: string) {
    const r =
      await sql<Row>`SELECT p.*,s.uuid AS subcategory_uuid FROM b2b_products p INNER JOIN b2b_product_subcategories s ON s.id=p.subcategory_id WHERE s.uuid=${subcategoryUuid} AND s.deleted_at IS NULL AND p.deleted_at IS NULL ORDER BY p.name`.execute(
        this.database
      );
    return r.rows.map(map);
  }
  async get(uuid: string) {
    const r =
      await sql<Row>`SELECT p.*,s.uuid AS subcategory_uuid FROM b2b_products p INNER JOIN b2b_product_subcategories s ON s.id=p.subcategory_id WHERE p.uuid=${uuid} AND p.deleted_at IS NULL LIMIT 1`.execute(
        this.database
      );
    return r.rows[0] ? map(r.rows[0]) : null;
  }
  async create(i: ProductInput) {
    const uuid = randomBytes(4).toString("hex");
    const r =
      await sql`INSERT INTO b2b_products(uuid,subcategory_id,name,description,image_path,minimum_price,maximum_price,currency,minimum_order_quantity,unit) SELECT ${uuid},id,${i.name},${i.description},${i.imagePath},${i.minimumPrice},${i.maximumPrice},${i.currency},${i.minimumOrderQuantity},${i.unit} FROM b2b_product_subcategories WHERE uuid=${i.subcategoryUuid} AND deleted_at IS NULL`.execute(
        this.database
      );
    return Number(r.numAffectedRows) > 0 ? this.get(uuid) : null;
  }
  async update(uuid: string, i: ProductInput) {
    const r =
      await sql`UPDATE b2b_products p INNER JOIN b2b_product_subcategories s ON s.uuid=${i.subcategoryUuid} AND s.deleted_at IS NULL SET p.subcategory_id=s.id,p.name=${i.name},p.description=${i.description},p.image_path=${i.imagePath},p.minimum_price=${i.minimumPrice},p.maximum_price=${i.maximumPrice},p.currency=${i.currency},p.minimum_order_quantity=${i.minimumOrderQuantity},p.unit=${i.unit} WHERE p.uuid=${uuid} AND p.deleted_at IS NULL`.execute(
        this.database
      );
    return Number(r.numAffectedRows) > 0 ? this.get(uuid) : null;
  }
  async status(uuid: string, status: "active" | "suspended") {
    const r =
      await sql`UPDATE b2b_products SET status=${status} WHERE uuid=${uuid} AND deleted_at IS NULL`.execute(
        this.database
      );
    return Number(r.numAffectedRows) > 0;
  }
  async remove(uuid: string) {
    const r =
      await sql`UPDATE b2b_products SET deleted_at=CURRENT_TIMESTAMP WHERE uuid=${uuid} AND deleted_at IS NULL`.execute(
        this.database
      );
    return Number(r.numAffectedRows) > 0;
  }
}
function map(r: Row): ProductRecord {
  return {
    createdAt: new Date(r.created_at).toISOString(),
    currency: r.currency,
    description: r.description,
    id: r.id,
    imagePath: r.image_path,
    maximumPrice: Number(r.maximum_price),
    minimumOrderQuantity: Number(r.minimum_order_quantity),
    minimumPrice: Number(r.minimum_price),
    name: r.name,
    status: r.status,
    subcategoryUuid: r.subcategory_uuid,
    unit: r.unit,
    uuid: r.uuid
  };
}
