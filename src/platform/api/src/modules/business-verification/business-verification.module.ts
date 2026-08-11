import { defineModule } from "@codexsun/framework/modules";
import type { FastifyInstance } from "fastify";
import { registerBusinessVerificationRoutes } from "./business-verification.routes.js";

export const businessVerificationModule = defineModule<{ app: FastifyInstance }>({
  key: "b2b.business-verification",
  label: "Business Verification",
  register: ({ app }) => registerBusinessVerificationRoutes(app)
});
