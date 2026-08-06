import { AppError } from "@codexsun/framework/errors";
import type { TradesModuleContext } from "../../request-context.js";
import { searchAlertCreatedEvent } from "./search-alert.events.js";
import { SearchAlertRepository } from "./search-alert.repository.js";
import type { SearchAlertInput, SearchAlertStatus } from "./search-alert.types.js";
export class SearchAlertService {
  private readonly repository;
  constructor(private readonly context: TradesModuleContext) {
    this.repository = new SearchAlertRepository(context.database);
  }
  async list() {
    await this.context.authorize("b2b.search-alert.view");
    return this.repository.list(this.context.actorEmail);
  }
  async create(input: SearchAlertInput) {
    await this.context.authorize("b2b.search-alert.create");
    const record = await this.repository.create(
      {
        ...input,
        name: input.name.trim(),
        product: input.product.trim(),
        market: input.market.trim()
      },
      this.context.actorEmail,
      searchAlertCreatedEvent
    );
    await this.audit("created", record);
    return record;
  }
  async setStatus(uuid: string, status: SearchAlertStatus) {
    await this.context.authorize("b2b.search-alert.update");
    if (!(await this.repository.setStatus(uuid, this.context.actorEmail, status)))
      throw AppError.notFound("Search alert not found.");
    await this.context.audit({
      action: status,
      moduleKey: "b2b.search-alert",
      recordId: 0,
      recordLabel: uuid,
      recordUuid: uuid
    });
    return { status, uuid };
  }
  async remove(uuid: string) {
    await this.context.authorize("b2b.search-alert.delete");
    if (!(await this.repository.remove(uuid, this.context.actorEmail)))
      throw AppError.notFound("Search alert not found.");
    await this.context.audit({
      action: "deleted",
      moduleKey: "b2b.search-alert",
      recordId: 0,
      recordLabel: uuid,
      recordUuid: uuid
    });
    return { deleted: true, uuid };
  }
  private audit(action: string, record: { id: number; name: string; uuid: string }) {
    return this.context.audit({
      action,
      moduleKey: "b2b.search-alert",
      recordId: record.id,
      recordLabel: record.name,
      recordUuid: record.uuid
    });
  }
}
