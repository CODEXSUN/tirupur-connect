import type { SearchAlertRecord } from "./search-alert.types.js";
export const searchAlertSyncPolicy = {
  conflict: "server-wins",
  direction: "bidirectional",
  scope: "alert-owner"
} as const;
export function canSyncSearchAlert(record: SearchAlertRecord, actorEmail: string) {
  return record.actorEmail === actorEmail;
}
