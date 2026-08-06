import { randomUUID } from "node:crypto";
import type { SearchAlertCreatedEvent, SearchAlertRecord } from "./search-alert.types.js";
export function searchAlertCreatedEvent(record: SearchAlertRecord): SearchAlertCreatedEvent {
  return {
    correlationId: randomUUID(),
    eventName: "search-alert.created",
    occurredAt: new Date().toISOString(),
    payload: { actorEmail: record.actorEmail, alertUuid: record.uuid },
    sourceModule: "b2b.search-alert"
  };
}
