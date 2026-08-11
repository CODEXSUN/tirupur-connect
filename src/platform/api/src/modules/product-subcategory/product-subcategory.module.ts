import { defineModule } from "@codexsun/framework/modules";
import type { FastifyInstance } from "fastify";
import { registerProductSubcategoryRoutes } from "./product-subcategory.routes.js";
export const productSubcategoryModule = defineModule<{ app: FastifyInstance }>({
  key: "b2b.product-subcategory",
  label: "Product Subcategory",
  register: ({ app }) => registerProductSubcategoryRoutes(app)
});
