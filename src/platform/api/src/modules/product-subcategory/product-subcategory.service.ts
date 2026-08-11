import { AppError } from "@codexsun/framework/errors";
import type { TradesModuleContext } from "../../request-context.js";
import { ProductSubcategoryRepository } from "./product-subcategory.repository.js";
import type { ProductSubcategoryInput } from "./product-subcategory.types.js";
export class ProductSubcategoryService {
  private readonly repository;
  constructor(private readonly context: TradesModuleContext) {
    this.repository = new ProductSubcategoryRepository(context.database);
  }
  async list(categoryUuid: string) {
    await this.context.authorize("b2b.product-subcategory.view");
    return this.repository.list(categoryUuid);
  }
  async get(uuid: string) {
    await this.context.authorize("b2b.product-subcategory.view");
    const r = await this.repository.get(uuid);
    if (!r) throw AppError.notFound("Product subcategory was not found.");
    return r;
  }
  async create(input: ProductSubcategoryInput) {
    await this.context.authorize("b2b.product-subcategory.create");
    const r = await this.repository.create(clean(input));
    if (!r) throw AppError.notFound("Parent category was not found.");
    await this.audit("created", r);
    return r;
  }
  async update(uuid: string, input: ProductSubcategoryInput) {
    await this.context.authorize("b2b.product-subcategory.update");
    const r = await this.repository.update(uuid, clean(input));
    if (!r) throw AppError.notFound("Product subcategory or parent category was not found.");
    await this.audit("updated", r);
    return r;
  }
  async status(uuid: string, status: "active" | "suspended") {
    await this.context.authorize("b2b.product-subcategory.suspend");
    if (!(await this.repository.status(uuid, status)))
      throw AppError.notFound("Product subcategory was not found.");
    return { updated: true };
  }
  async remove(uuid: string) {
    await this.context.authorize("b2b.product-subcategory.delete");
    if (!(await this.repository.remove(uuid)))
      throw AppError.notFound("Product subcategory was not found.");
    return { deleted: true };
  }
  private audit(action: string, r: { id: number; name: string; uuid: string }) {
    return this.context.audit({
      action,
      moduleKey: "b2b.product-subcategory",
      recordId: r.id,
      recordLabel: r.name,
      recordUuid: r.uuid
    });
  }
}
function clean(input: ProductSubcategoryInput) {
  return {
    ...input,
    name: input.name.trim(),
    description: input.description.trim(),
    imagePath: input.imagePath.trim()
  };
}
