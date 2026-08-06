import { AppError } from "@codexsun/framework/errors";
import type { TradesModuleContext } from "../../request-context.js";
import { ProductCategoryRepository } from "./product-category.repository.js";
import type { ProductCategoryInput, ProductCategoryStatus } from "./product-category.types.js";
export class ProductCategoryService {
  private readonly repository;
  constructor(private readonly context: TradesModuleContext) {
    this.repository = new ProductCategoryRepository(context.database);
  }
  async list() {
    await this.context.authorize("b2b.product-category.view");
    return this.repository.list();
  }
  async get(uuid: string) {
    await this.context.authorize("b2b.product-category.view");
    const item = await this.repository.get(uuid);
    if (!item) throw AppError.notFound("Product category not found.");
    return item;
  }
  async create(input: ProductCategoryInput) {
    await this.context.authorize("b2b.product-category.create");
    const item = await this.repository.create(clean(input));
    if (!item) throw AppError.internal("Product category was not created.");
    await this.audit("created", item);
    return item;
  }
  async update(uuid: string, input: ProductCategoryInput) {
    await this.context.authorize("b2b.product-category.update");
    const item = await this.repository.update(uuid, clean(input));
    if (!item) throw AppError.notFound("Product category not found.");
    await this.audit("updated", item);
    return item;
  }
  async setStatus(uuid: string, status: ProductCategoryStatus) {
    await this.context.authorize("b2b.product-category.suspend");
    if (!(await this.repository.setStatus(uuid, status)))
      throw AppError.notFound("Product category not found.");
    await this.context.audit({
      action: status,
      moduleKey: "b2b.product-category",
      recordId: 0,
      recordLabel: uuid,
      recordUuid: uuid
    });
    return { status, uuid };
  }
  async remove(uuid: string) {
    await this.context.authorize("b2b.product-category.delete");
    if (!(await this.repository.remove(uuid)))
      throw AppError.notFound("Product category not found.");
    await this.context.audit({
      action: "deleted",
      moduleKey: "b2b.product-category",
      recordId: 0,
      recordLabel: uuid,
      recordUuid: uuid
    });
    return { deleted: true, uuid };
  }
  private audit(action: string, item: { id: number; name: string; uuid: string }) {
    return this.context.audit({
      action,
      moduleKey: "b2b.product-category",
      recordId: item.id,
      recordLabel: item.name,
      recordUuid: item.uuid
    });
  }
}
function clean(input: ProductCategoryInput) {
  return {
    description: input.description.trim(),
    imagePath: input.imagePath.trim(),
    name: input.name.trim()
  };
}
