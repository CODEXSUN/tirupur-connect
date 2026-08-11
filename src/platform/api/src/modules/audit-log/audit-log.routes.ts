import { registerContractRoute } from "@codexsun/framework/http";
import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { tradesRequestContext } from "../../request-context.js";
import { AuditLogService } from "./audit-log.service.js";
const response = z.object({
  id: z.number(),
  uuid: z.string().uuid(),
  actorEmail: z.string().email(),
  moduleKey: z.string(),
  action: z.string(),
  recordId: z.string(),
  recordUuid: z.string(),
  recordLabel: z.string(),
  createdAt: z.string()
});
export async function registerAuditLogRoutes(app: FastifyInstance) {
  registerContractRoute(app, {
    method: "GET",
    url: "/admin/audit-log",
    schemas: { response: z.array(response) },
    handler: ({ request }) => new AuditLogService(tradesRequestContext(request)).list()
  });
}
