export type SourcingRequirementStatus = "draft" | "live" | "closed";

export type SourcingRequirementInput = {
  category: string;
  description: string;
  destination: string;
  quantity: number;
  targetDate: string;
  title: string;
};

export type SourcingRequirementRecord = SourcingRequirementInput & {
  buyerEmail: string;
  createdAt: string;
  id: number;
  status: SourcingRequirementStatus;
  uuid: string;
};

export type RequirementCreatedEvent = {
  correlationId: string;
  eventName: "sourcing.requirement.created";
  occurredAt: string;
  payload: {
    buyerEmail: string;
    category: string;
    quantity: number;
    requirementId: number;
    requirementUuid: string;
  };
  sourceModule: "b2b.sourcing-requirement";
};

export type RequirementMatchJob = RequirementCreatedEvent & {
  idempotencyKey: string;
  retry: { attempts: 5; backoffMs: 30000 };
};
