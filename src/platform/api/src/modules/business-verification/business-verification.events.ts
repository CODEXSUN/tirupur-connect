import { randomUUID } from "node:crypto";
import type {
  VerificationApplicationRecord,
  VerificationEvent
} from "./business-verification.types.js";

export function verificationEvent(
  eventName: VerificationEvent["eventName"],
  record: VerificationApplicationRecord
): VerificationEvent {
  return {
    correlationId: randomUUID(),
    eventName,
    occurredAt: new Date().toISOString(),
    payload: {
      applicationUuid: record.uuid,
      businessUuid: record.businessUuid,
      status: record.status
    },
    sourceModule: "b2b.business-verification"
  };
}
