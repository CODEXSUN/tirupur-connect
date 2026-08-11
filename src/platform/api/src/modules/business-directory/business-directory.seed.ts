import type { Kysely } from "kysely";
import type { TradesDatabase } from "../../database/schema.js";

export async function seedBusinessDirectoryModule(_database: Kysely<TradesDatabase>) {
  // Business records are user-owned. This owner does not seed verification claims.
}
