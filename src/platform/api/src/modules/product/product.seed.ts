import type { Kysely } from "kysely";
import type { TradesDatabase } from "../../database/schema.js";
export async function seedProductModule(_database: Kysely<TradesDatabase>) {
  /* Client-owned products are not fabricated. */
}
