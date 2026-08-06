import type { SupplierContactRequestRecord } from "./supplier-contact-request.types.js";
export const supplierContactRequestSyncPolicy = {
  conflict: "server-wins",
  direction: "server-to-client",
  scope: "request-owner"
} as const;
export function canSyncSupplierContactRequest(
  record: SupplierContactRequestRecord,
  actorEmail: string
) {
  return record.actorEmail === actorEmail;
}
