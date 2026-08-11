import { defineModule } from "@codexsun/framework/modules";
import type { FastifyInstance } from "fastify";
import { registerProductRoutes } from "./product.routes.js";
export const productModule = defineModule<{ app: FastifyInstance }>({
  key: "b2b.product",
  label: "Product",
  register: ({ app }) => registerProductRoutes(app)
});
