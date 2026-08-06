export type SupplierContactKind = "enquiry" | "callback";
export type SupplierContactRequestInput = {
  callbackDate?: string | undefined;
  callbackTime?: string | undefined;
  company: string;
  deliveryDate?: string | undefined;
  details: string;
  email: string;
  kind: SupplierContactKind;
  name: string;
  phone: string;
  product?: string | undefined;
  quantity?: string | undefined;
  supplierUuid: string;
  targetMarket?: string | undefined;
};
export type SupplierContactRequestRecord = SupplierContactRequestInput & {
  actorEmail: string;
  createdAt: string;
  id: number;
  status: "submitted" | "contacted" | "closed";
  uuid: string;
};
export type SupplierContactRequestedEvent = {
  correlationId: string;
  eventName: "supplier.contact.requested";
  occurredAt: string;
  payload: { contactUuid: string; kind: SupplierContactKind; supplierUuid: string };
  sourceModule: "b2b.supplier-contact-request";
};
export type SupplierContactNotificationJob = SupplierContactRequestedEvent & {
  idempotencyKey: string;
  retry: { attempts: 5; backoffMs: 30000 };
};
