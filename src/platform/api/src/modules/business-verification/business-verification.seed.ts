import type { Kysely } from "kysely";
import type { TradesDatabase } from "../../database/schema.js";

export async function seedBusinessVerificationModule(_database: Kysely<TradesDatabase>) {
  // Verification requires submitted evidence and a reviewer decision.
}
