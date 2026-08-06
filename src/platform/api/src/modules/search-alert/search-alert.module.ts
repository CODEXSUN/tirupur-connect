import { defineModule } from "@codexsun/framework/modules";
import type { FastifyInstance } from "fastify";
import { registerSearchAlertRoutes } from "./search-alert.routes.js";
export const searchAlertModule = defineModule<{ app: FastifyInstance }>({
  key: "b2b.search-alert",
  label: "Marketplace Search Alert",
  register: ({ app }) => registerSearchAlertRoutes(app)
});
