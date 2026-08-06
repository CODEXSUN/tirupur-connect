import { defineModule } from "@codexsun/framework/modules";
import type { FastifyInstance } from "fastify";
import { registerSupplierRoutes } from "./supplier.routes.js";
export const supplierModuleExemptions = {
  events: "Read-only verified directory has no owned asynchronous event.",
  sync: "Server-authoritative directory is read online.",
  worker: "No retryable supplier job is owned by this read projection."
} as const;
export const supplierModule = defineModule<{ app: FastifyInstance }>({
  key: "b2b.supplier",
  label: "Verified Supplier Directory",
  register: ({ app }) => registerSupplierRoutes(app)
});
