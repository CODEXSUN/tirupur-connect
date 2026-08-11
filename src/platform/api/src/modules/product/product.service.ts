import { AppError } from "@codexsun/framework/errors";
import type { TradesModuleContext } from "../../request-context.js";
import { ProductRepository } from "./product.repository.js";
import type { ProductInput } from "./product.types.js";
export class ProductService {
  private readonly repository;
  constructor(private readonly context: TradesModuleContext) {
    this.repository = new ProductRepository(context.database);
  }
  async list(uuid: string) {
    await this.context.authorize("b2b.product.view");
    return this.repository.list(uuid);
  }
  async create(input: ProductInput) {
    await this.context.authorize("b2b.product.create");
    validate(input);
    const r = await this.repository.create(clean(input));
    if (!r) throw AppError.notFound("Parent subcategory was not found.");
    await this.audit("created", r);
    return r;
  }
  async update(uuid: string, input: ProductInput) {
    await this.context.authorize("b2b.product.update");
    validate(input);
    const r = await this.repository.update(uuid, clean(input));
    if (!r) throw AppError.notFound("Product or parent subcategory was not found.");
    await this.audit("updated", r);
    return r;
  }
  async status(uuid: string, status: "active" | "suspended") {
    await this.context.authorize("b2b.product.suspend");
    if (!(await this.repository.status(uuid, status)))
      throw AppError.notFound("Product was not found.");
    return { updated: true };
  }
  async remove(uuid: string) {
    await this.context.authorize("b2b.product.delete");
    if (!(await this.repository.remove(uuid))) throw AppError.notFound("Product was not found.");
    return { deleted: true };
  }
  private audit(action: string, r: { id: number; name: string; uuid: string }) {
    return this.context.audit({
      action,
      moduleKey: "b2b.product",
      recordId: r.id,
      recordLabel: r.name,
      recordUuid: r.uuid
    });
  }
}
function clean(i: ProductInput) {
  return {
    ...i,
    name: i.name.trim(),
    description: i.description.trim(),
    imagePath: i.imagePath.trim(),
    currency: i.currency.trim().toUpperCase(),
    unit: i.unit.trim()
  };
}
function validate(i: ProductInput) {
  if (i.maximumPrice < i.minimumPrice)
    throw AppError.validation("Maximum price must be greater than or equal to minimum price.");
  if (i.minimumPrice < 0 || i.minimumOrderQuantity <= 0)
    throw AppError.validation("Price and minimum order quantity must be valid.");
}
