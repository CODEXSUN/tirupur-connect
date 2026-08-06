import { defineModule } from "@codexsun/framework/modules";
import type { FastifyInstance } from "fastify";
import { registerSourcingRequirementRoutes } from "./sourcing-requirement.routes.js";
export const sourcingRequirementModule = defineModule<{ app: FastifyInstance }>({
  key: "b2b.sourcing-requirement",
  label: "Sourcing Requirement",
  register: ({ app }) => registerSourcingRequirementRoutes(app)
});
