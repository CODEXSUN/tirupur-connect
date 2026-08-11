import { defineModule } from "@codexsun/framework/modules";
import type { FastifyInstance } from "fastify";
import { registerAuditLogRoutes } from "./audit-log.routes.js";
export const auditLogModule = defineModule<{ app: FastifyInstance }>({
  key: "platform.audit-log",
  label: "Audit Log",
  register: ({ app }) => registerAuditLogRoutes(app)
});
