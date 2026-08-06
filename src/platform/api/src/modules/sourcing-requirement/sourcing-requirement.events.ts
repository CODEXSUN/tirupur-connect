import { randomUUID } from "node:crypto";
import type {
  RequirementCreatedEvent,
  SourcingRequirementRecord
} from "./sourcing-requirement.types.js";

export function requirementCreatedEvent(
  record: SourcingRequirementRecord
): RequirementCreatedEvent {
  return {
    correlationId: randomUUID(),
    eventName: "sourcing.requirement.created",
    occurredAt: new Date().toISOString(),
    payload: {
      buyerEmail: record.buyerEmail,
      category: record.category,
      quantity: record.quantity,
      requirementId: record.id,
      requirementUuid: record.uuid
    },
    sourceModule: "b2b.sourcing-requirement"
  };
}
