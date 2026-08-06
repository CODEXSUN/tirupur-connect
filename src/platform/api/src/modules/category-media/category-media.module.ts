import { defineModule } from "@codexsun/framework/modules";
import type { FastifyInstance } from "fastify";
import { registerCategoryMediaRoutes } from "./category-media.routes.js";

export const categoryMediaModule = defineModule<{ app: FastifyInstance }>({
  key: "catalog.category-media",
  label: "Category Media",
  register: ({ app }) => registerCategoryMediaRoutes(app)
});
