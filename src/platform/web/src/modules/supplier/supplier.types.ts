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
  verificationState:
    | "unverified"
    | "basic_verified"
    | "business_verified"
    | "capability_verified"
    | "fully_verified";
};
export type SupplierFilters = {
  capability: string;
  capacity: string;
  market: string;
  query: string;
};
export const supplierFrontendExemptions = {
  form: "Business Directory owns supplier profile mutations.",
  schema: "Only executable directory filter validation is owned here."
} as const;
