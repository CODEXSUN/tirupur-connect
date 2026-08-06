import { randomUUID } from "node:crypto";
import type {
  SupplierContactRequestRecord,
  SupplierContactRequestedEvent
} from "./supplier-contact-request.types.js";
export function supplierContactRequestedEvent(
  record: SupplierContactRequestRecord
): SupplierContactRequestedEvent {
  return {
    correlationId: randomUUID(),
    eventName: "supplier.contact.requested",
    occurredAt: new Date().toISOString(),
    payload: { contactUuid: record.uuid, kind: record.kind, supplierUuid: record.supplierUuid },
    sourceModule: "b2b.supplier-contact-request"
  };
}
