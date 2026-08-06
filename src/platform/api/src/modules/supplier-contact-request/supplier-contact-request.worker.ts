import type {
  SupplierContactNotificationJob,
  SupplierContactRequestedEvent
} from "./supplier-contact-request.types.js";
export const supplierContactQueue = "b2b.supplier-contact";
export function supplierContactNotificationJob(
  event: SupplierContactRequestedEvent
): SupplierContactNotificationJob {
  return {
    ...event,
    idempotencyKey: `supplier-contact:${event.payload.contactUuid}`,
    retry: { attempts: 5, backoffMs: 30000 }
  };
}
export async function deliverSupplierContactNotification(
  job: SupplierContactNotificationJob,
  deliver: (job: SupplierContactNotificationJob) => Promise<void>
) {
  await deliver(job);
  return { contactUuid: job.payload.contactUuid, delivered: true };
}
