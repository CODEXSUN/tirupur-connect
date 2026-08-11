import { AppError } from "@codexsun/framework/errors";
import type { TradesModuleContext } from "../../request-context.js";
import { BusinessDirectoryAccess } from "../business-directory/index.js";
import { verificationEvent } from "./business-verification.events.js";
import { BusinessVerificationRepository } from "./business-verification.repository.js";
import type {
  VerificationApplicationInput,
  VerificationDecisionInput
} from "./business-verification.types.js";

export class BusinessVerificationService {
  private readonly directory;
  private readonly repository;

  constructor(private readonly context: TradesModuleContext) {
    this.directory = new BusinessDirectoryAccess(context.database);
    this.repository = new BusinessVerificationRepository(context.database);
  }

  async listOwned() {
    await this.context.authorize("b2b.verification.view");
    return this.repository.listOwned(this.context.actorEmail);
  }

  async listForReview() {
    await this.context.authorize("b2b.verification.review");
    return this.repository.listForReview();
  }

  async submit(input: VerificationApplicationInput) {
    await this.context.authorize("b2b.verification.submit");
    validateEvidence(input);
    const membership = await this.directory.membership(input.businessUuid, this.context.actorEmail);
    if (!membership || !["owner", "manager"].includes(membership.role)) {
      throw AppError.forbidden("Only an owner or manager can submit business evidence.");
    }
    const record = await this.repository.create(
      input,
      membership.businessId,
      this.context.actorEmail,
      (created) => verificationEvent("verification.application.submitted", created)
    );
    await this.audit("submitted", record);
    return record;
  }

  async decide(uuid: string, input: VerificationDecisionInput) {
    await this.context.authorize("b2b.verification.decide");
    const record = await this.repository.decide(
      uuid,
      { ...input, note: input.note.trim() },
      this.context.actorEmail,
      async (transaction, businessId, state) =>
        new BusinessDirectoryAccess(transaction).setVerificationState(businessId, state),
      (decided) => verificationEvent("verification.application.decided", decided)
    );
    if (!record) throw AppError.conflict("Only a submitted application can receive a decision.");
    await this.audit(input.decision === "approve" ? "approved" : "rejected", record);
    return record;
  }

  private audit(action: string, record: { id: number; uuid: string; businessUuid: string }) {
    return this.context.audit({
      action,
      moduleKey: "b2b.business-verification",
      recordId: record.id,
      recordLabel: record.businessUuid,
      recordUuid: record.uuid
    });
  }
}

function validateEvidence(input: VerificationApplicationInput) {
  const kinds = new Set(input.evidence.map((item) => item.kind));
  const required: Record<VerificationApplicationInput["requestedState"], string[]> = {
    basic_verified: ["business_registration"],
    business_verified: ["business_registration", "tax_registration", "factory_address"],
    capability_verified: ["business_registration", "factory_address", "certification"],
    fully_verified: [
      "business_registration",
      "tax_registration",
      "factory_address",
      "certification",
      "export_record"
    ]
  };
  const missing = required[input.requestedState].filter((kind) => !kinds.has(kind as never));
  if (missing.length > 0)
    throw AppError.validation(`Missing required evidence: ${missing.join(", ")}.`);
}
