import { sql, type Kysely } from "kysely";
import type { TradesDatabase } from "../../database/schema.js";
import type { RequirementMatchJob } from "./sourcing-requirement.types.js";

export const requirementMatchQueue = "b2b.matchmaking";
export function requirementMatchJob(
  event: Omit<RequirementMatchJob, "idempotencyKey" | "retry">
): RequirementMatchJob {
  return {
    ...event,
    idempotencyKey: `requirement-created:${event.payload.requirementUuid}`,
    retry: { attempts: 5, backoffMs: 30000 }
  };
}
export async function completeRequirementMatchJob(
  database: Kysely<TradesDatabase>,
  job: RequirementMatchJob
) {
  await sql`UPDATE b2b_queue_outbox SET status='completed',completed_at=CURRENT_TIMESTAMP,last_error=NULL WHERE queue_name=${requirementMatchQueue} AND idempotency_key=${job.idempotencyKey}`.execute(
    database
  );
  return { matched: true, requirementUuid: job.payload.requirementUuid };
}
