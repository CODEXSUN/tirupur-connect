import { defineModule } from "@codexsun/framework/modules";
import type { FastifyInstance } from "fastify";
import { registerProductCategoryRoutes } from "./product-category.routes.js";
export const productCategoryModuleExemptions = {
  events: "Synchronous master-data lifecycle has no downstream event yet.",
  sync: "Server-authoritative catalog is read online.",
  worker: "No retryable category task is owned by this master-data module."
} as const;
export const productCategoryModule = defineModule<{ app: FastifyInstance }>({
  key: "b2b.product-category",
  label: "Product Categories",
  register: ({ app }) => registerProductCategoryRoutes(app)
});
