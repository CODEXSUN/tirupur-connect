import { AppError } from "@codexsun/framework/errors";
import type { TradesModuleContext } from "../../request-context.js";
import { businessDirectoryEvent } from "./business-directory.events.js";
import { BusinessDirectoryRepository } from "./business-directory.repository.js";
import type { BusinessDirectoryInput } from "./business-directory.types.js";

export class BusinessDirectoryService {
  private readonly repository;

  constructor(private readonly context: TradesModuleContext) {
    this.repository = new BusinessDirectoryRepository(context.database);
  }

  async listOwned() {
    await this.context.authorize("b2b.directory.view");
    return this.repository.listOwned(this.context.actorEmail);
  }

  async listPublished() {
    await this.context.authorize("b2b.directory.view");
    return this.repository.listPublished();
  }

  async getOwned(uuid: string) {
    await this.context.authorize("b2b.directory.view");
    const record = await this.repository.getOwned(uuid, this.context.actorEmail);
    if (!record)
      throw AppError.notFound("Business was not found in your organization memberships.");
    return record;
  }

  async getPublished(uuid: string) {
    await this.context.authorize("b2b.directory.view");
    const record = await this.repository.getPublished(uuid);
    if (!record) throw AppError.notFound("Published business was not found.");
    return record;
  }

  async create(input: BusinessDirectoryInput) {
    await this.context.authorize("b2b.directory.create");
    const value = validate(input);
    const record = await this.repository.create(value, this.context.actorEmail, (created) =>
      businessDirectoryEvent("directory.business.created", created, this.context.actorEmail)
    );
    await this.audit("created", record);
    return record;
  }

  async update(uuid: string, input: BusinessDirectoryInput) {
    await this.context.authorize("b2b.directory.update");
    const record = await this.repository.update(
      uuid,
      validate(input),
      this.context.actorEmail,
      (updated) =>
        businessDirectoryEvent("directory.business.updated", updated, this.context.actorEmail)
    );
    if (!record) throw AppError.forbidden("Only an owner or manager can update this business.");
    await this.audit("updated", record);
    return record;
  }

  async publish(uuid: string) {
    await this.context.authorize("b2b.directory.publish");
    const record = await this.repository.publish(uuid, this.context.actorEmail, (published) =>
      businessDirectoryEvent("directory.business.published", published, this.context.actorEmail)
    );
    if (!record) throw AppError.forbidden("Only an owner or manager can publish this business.");
    await this.audit("published", record);
    return record;
  }

  private audit(action: string, record: { id: number; publicName: string; uuid: string }) {
    return this.context.audit({
      action,
      moduleKey: "b2b.business-directory",
      recordId: record.id,
      recordLabel: record.publicName,
      recordUuid: record.uuid
    });
  }
}

function validate(input: BusinessDirectoryInput): BusinessDirectoryInput {
  const value = {
    ...input,
    capabilities: unique(input.capabilities),
    city: input.city.trim(),
    country: input.country.trim(),
    description: input.description.trim(),
    legalName: input.legalName.trim(),
    markets: unique(input.markets),
    publicName: input.publicName.trim(),
    website: input.website.trim()
  };
  if (value.capabilities.length === 0 && value.kind !== "buyer") {
    throw AppError.validation("A supplier business must declare at least one capability.");
  }
  return value;
}

function unique(values: string[]) {
  return [...new Set(values.map((value) => value.trim()).filter(Boolean))].slice(0, 30);
}
