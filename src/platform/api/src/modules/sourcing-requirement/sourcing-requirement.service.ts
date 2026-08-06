import { AppError } from "@codexsun/framework/errors";
import type { TradesModuleContext } from "../../request-context.js";
import { requirementCreatedEvent } from "./sourcing-requirement.events.js";
import { SourcingRequirementRepository } from "./sourcing-requirement.repository.js";
import type { SourcingRequirementInput } from "./sourcing-requirement.types.js";

export class SourcingRequirementService {
  private readonly repository;
  constructor(private readonly context: TradesModuleContext) {
    this.repository = new SourcingRequirementRepository(context.database);
  }
  async list() {
    await this.context.authorize("b2b.requirement.view");
    return this.repository.list(this.context.actorEmail);
  }
  async listForOperations() {
    await this.context.authorize("b2b.requirement.moderate");
    return this.repository.list(this.context.actorEmail, true);
  }
  async create(input: SourcingRequirementInput) {
    await this.context.authorize("b2b.requirement.create");
    const value = validateInput(input);
    const record = await this.repository.create(
      value,
      this.context.actorEmail,
      requirementCreatedEvent
    );
    await this.context.audit({
      action: "created",
      moduleKey: "b2b.sourcing-requirement",
      recordId: record.id,
      recordLabel: record.title,
      recordUuid: record.uuid
    });
    return record;
  }
}
function validateInput(input: SourcingRequirementInput): SourcingRequirementInput {
  const value = {
    ...input,
    category: input.category.trim(),
    description: input.description.trim(),
    destination: input.destination.trim(),
    title: input.title.trim()
  };
  if (value.title.length < 5)
    throw AppError.validation("Requirement title must contain at least 5 characters.");
  if (value.description.length < 20)
    throw AppError.validation("Requirement description must contain at least 20 characters.");
  if (value.quantity <= 0) throw AppError.validation("Requirement quantity must be positive.");
  if (new Date(`${value.targetDate}T00:00:00Z`).getTime() <= Date.now())
    throw AppError.validation("Requirement target date must be in the future.");
  return value;
}
