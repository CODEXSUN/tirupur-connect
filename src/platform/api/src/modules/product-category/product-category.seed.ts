import { createHash } from "node:crypto";
import { sql, type Kysely } from "kysely";
import type { TradesDatabase } from "../../database/schema.js";
const items = [
  [
    "T-Shirts & Polos",
    "Cotton, organic and performance knits",
    "/images/categories/tshirts-polos.jpg"
  ],
  ["Kidswear", "Safe, soft and export-ready collections", "/images/categories/kids-babywear.jpg"],
  ["Activewear", "Moisture-wicking and technical fabrics", "/images/categories/activewear.jpg"],
  ["Innerwear", "Comfort basics and private-label ranges", "/images/categories/innerwear.jpg"],
  ["Nightwear", "Cotton sets, loungewear and sleepwear", "/images/categories/night-loungewear.jpg"],
  [
    "Knitted Fabrics",
    "Single jersey, rib, interlock and fleece",
    "/images/categories/knitted-fabrics.jpg"
  ]
] as const;
export async function seedProductCategoryModule(database: Kysely<TradesDatabase>) {
  for (const [name, description, image] of items) {
    const uuid = createHash("sha256").update(name).digest("hex").slice(0, 8);
    await sql`INSERT INTO b2b_product_categories (uuid,name,description,image_path,status) VALUES (${uuid},${name},${description},${image},'active') ON DUPLICATE KEY UPDATE description=VALUES(description),image_path=VALUES(image_path)`.execute(
      database
    );
  }
  return { seeded: items.length };
}
