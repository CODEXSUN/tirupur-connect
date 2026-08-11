import { randomUUID } from "node:crypto";
import type {
  BusinessDirectoryEvent,
  BusinessDirectoryRecord
} from "./business-directory.types.js";

export function businessDirectoryEvent(
  eventName: BusinessDirectoryEvent["eventName"],
  record: BusinessDirectoryRecord,
  actorEmail: string
): BusinessDirectoryEvent {
  return {
    correlationId: randomUUID(),
    eventName,
    occurredAt: new Date().toISOString(),
    payload: { actorEmail, businessUuid: record.uuid, status: record.status },
    sourceModule: "b2b.business-directory"
  };
}
