export type EvidenceKind =
  | "business_registration"
  | "tax_registration"
  | "factory_address"
  | "certification"
  | "export_record";
export type VerificationApplicationRecord = {
  id: number;
  uuid: string;
  businessUuid: string;
  requestedState: "basic_verified" | "business_verified" | "capability_verified" | "fully_verified";
  status: "draft" | "submitted" | "under_review" | "approved" | "rejected";
  submittedBy: string;
  reviewerEmail: string;
  decisionNote: string;
  decidedAt: string | null;
  createdAt: string;
  evidence: Array<{ kind: EvidenceKind; reference: string; filePath: string }>;
};
export type VerificationApplicationInput = Pick<
  VerificationApplicationRecord,
  "businessUuid" | "requestedState" | "evidence"
>;
