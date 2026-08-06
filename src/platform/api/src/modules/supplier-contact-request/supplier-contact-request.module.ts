import { defineModule } from "@codexsun/framework/modules";
import type { FastifyInstance } from "fastify";
import { registerSupplierContactRequestRoutes } from "./supplier-contact-request.routes.js";
export const supplierContactRequestModule = defineModule<{ app: FastifyInstance }>({
  key: "b2b.supplier-contact-request",
  label: "Supplier Contact Request",
  register: ({ app }) => registerSupplierContactRequestRoutes(app)
});
