import type { TradesModuleContext } from "../../request-context.js";
import { AuditLogRepository } from "./audit-log.repository.js";
export class AuditLogService {
  private readonly repository;
  constructor(private readonly context: TradesModuleContext) {
    this.repository = new AuditLogRepository(context.database);
  }
  async list() {
    await this.context.authorize("platform.audit.view");
    return this.repository.list();
  }
}
