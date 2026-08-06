import type { SourcingRequirementRecord } from "./sourcing-requirement.types.js";

export const sourcingRequirementSyncPolicy = {
  conflict: "server-wins",
  direction: "server-to-client",
  scope: "authenticated-buyer"
} as const;
export function canSyncSourcingRequirement(record: SourcingRequirementRecord, actorEmail: string) {
  return record.buyerEmail === actorEmail;
}
