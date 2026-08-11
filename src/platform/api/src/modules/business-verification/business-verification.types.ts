export type VerificationState =
  "unverified" | "basic_verified" | "business_verified" | "capability_verified" | "fully_verified";
export type VerificationStatus = "draft" | "submitted" | "under_review" | "approved" | "rejected";
export type EvidenceKind =
  | "business_registration"
  | "tax_registration"
  | "factory_address"
  | "certification"
  | "export_record";

export type VerificationEvidenceInput = { kind: EvidenceKind; reference: string; filePath: string };
export type VerificationApplicationInput = {
  businessUuid: string;
  requestedState: Exclude<VerificationState, "unverified">;
  evidence: VerificationEvidenceInput[];
};
export type VerificationDecisionInput = { decision: "approve" | "reject"; note: string };
export type VerificationApplicationRecord = {
  businessUuid: string;
  createdAt: string;
  decidedAt: string | null;
  decisionNote: string;
  evidence: VerificationEvidenceInput[];
  id: number;
  requestedState: Exclude<VerificationState, "unverified">;
  reviewerEmail: string;
  status: VerificationStatus;
  submittedBy: string;
  uuid: string;
};

export type VerificationEvent = {
  correlationId: string;
  eventName: "verification.application.submitted" | "verification.application.decided";
  occurredAt: string;
  payload: { applicationUuid: string; businessUuid: string; status: VerificationStatus };
  sourceModule: "b2b.business-verification";
};
