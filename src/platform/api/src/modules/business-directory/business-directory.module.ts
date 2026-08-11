import { defineModule } from "@codexsun/framework/modules";
import type { FastifyInstance } from "fastify";
import { registerBusinessDirectoryRoutes } from "./business-directory.routes.js";

export const businessDirectoryModule = defineModule<{ app: FastifyInstance }>({
  key: "b2b.business-directory",
  label: "Business Directory",
  register: ({ app }) => registerBusinessDirectoryRoutes(app)
});
