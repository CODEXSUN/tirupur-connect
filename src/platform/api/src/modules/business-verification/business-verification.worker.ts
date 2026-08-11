import type { VerificationEvent } from "./business-verification.types.js";
export const businessVerificationQueue = "b2b.verification";
export function businessVerificationDelivery(event: VerificationEvent) {
  return {
    ...event,
    idempotencyKey: `${event.eventName}:${event.payload.applicationUuid}:${event.occurredAt}`,
    retry: { attempts: 5, backoffMs: 30000 }
  } as const;
}
