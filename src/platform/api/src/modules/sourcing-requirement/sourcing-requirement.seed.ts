import type { Kysely } from "kysely";
import type { TradesDatabase } from "../../database/schema.js";

export async function seedSourcingRequirementModule(_database: Kysely<TradesDatabase>) {
  return {
    inserted: 0,
    policy: "No business requirements are seeded; buyers own every record."
  } as const;
}
