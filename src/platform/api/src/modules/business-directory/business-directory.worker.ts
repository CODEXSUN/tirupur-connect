import type { BusinessDirectoryEvent } from "./business-directory.types.js";
export const businessDirectoryQueue = "b2b.directory";
export function businessDirectoryDelivery(event: BusinessDirectoryEvent) {
  return {
    ...event,
    idempotencyKey: `${event.eventName}:${event.payload.businessUuid}:${event.occurredAt}`,
    retry: { attempts: 5, backoffMs: 30000 }
  } as const;
}
