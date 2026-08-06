import type { Kysely } from "kysely";
import type { TradesDatabase } from "../../database/schema.js";
export async function seedSearchAlertModule(_database: Kysely<TradesDatabase>) {
  return { inserted: 0, policy: "Search alerts are user-owned and never seeded." } as const;
}
