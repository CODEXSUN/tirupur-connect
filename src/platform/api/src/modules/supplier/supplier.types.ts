export type SupplierStatus = "active" | "suspended";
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
  status: SupplierStatus;
  uuid: string;
};
