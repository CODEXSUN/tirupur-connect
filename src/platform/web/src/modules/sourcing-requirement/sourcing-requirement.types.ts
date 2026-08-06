export type SourcingRequirementStatus = "draft" | "live" | "closed";

export type SourcingRequirementRecord = {
  buyerEmail: string;
  category: string;
  createdAt: string;
  description: string;
  destination: string;
  id: number;
  quantity: number;
  status: SourcingRequirementStatus;
  targetDate: string;
  title: string;
  uuid: string;
};

export type SourcingRequirementSave = {
  category: string;
  description: string;
  destination: string;
  quantity: number;
  targetDate: string;
  title: string;
};
