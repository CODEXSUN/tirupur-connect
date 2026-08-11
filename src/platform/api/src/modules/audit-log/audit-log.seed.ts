import type { Kysely } from "kysely";
import type { TradesDatabase } from "../../database/schema.js";
export async function seedAuditLogModule(_database: Kysely<TradesDatabase>) {
  /* Audit records come from user actions. */
}
