import type { Kysely } from "kysely";
import type { TradesDatabase } from "../../database/schema.js";
export async function seedSupplierContactRequestModule(_database: Kysely<TradesDatabase>) {
  return { inserted: 0, policy: "Contact requests are buyer-owned and never seeded." } as const;
}
