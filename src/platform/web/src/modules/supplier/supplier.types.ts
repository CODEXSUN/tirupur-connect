export type SupplierRecord = {
  capabilities: string[];
  capacity: string;
  capacityValue: number;
  certifications: string[];
  createdAt: string;
  id: number;
  leadTime: string;
  market: string;
  markets: string[];
  moq: string;
  name: string;
  since: string;
  specialty: string;
  status: "active" | "suspended";
  uuid: string;
};
export type SupplierFilters = {
  capability: string;
  capacity: string;
  market: string;
  query: string;
};
export const supplierFrontendExemptions = {
  form: "The verified client directory is read-only; mutations belong to back-office supplier onboarding.",
  schema: "Only executable directory filter validation is owned here."
} as const;
