import { AppError } from "@codexsun/framework/errors";
import type { TradesModuleContext } from "../../request-context.js";
import { SupplierRepository } from "./supplier.repository.js";
export class SupplierService {
  private readonly repository;
  constructor(private readonly context: TradesModuleContext) {
    this.repository = new SupplierRepository(context.database);
  }
  async list() {
    await this.context.authorize("b2b.supplier.view");
    return this.repository.list();
  }
  async get(uuid: string) {
    await this.context.authorize("b2b.supplier.view");
    const record = await this.repository.get(uuid);
    if (!record) throw AppError.notFound("Supplier not found.");
    return record;
  }
}
