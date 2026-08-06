export type SupplierContactKind = "enquiry" | "callback";
export type SupplierContactRequestSave = {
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
export type SupplierContactRequestRecord = SupplierContactRequestSave & {
  actorEmail: string;
  createdAt: string;
  id: number;
  status: "submitted" | "contacted" | "closed";
  uuid: string;
};
export const supplierContactFrontendExemptions = {
  list: "Create-only buyer workflow; submitted requests are projected in Leads, the owning operational list."
} as const;
