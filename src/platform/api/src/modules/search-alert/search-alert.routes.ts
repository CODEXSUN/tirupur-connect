import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { registerContractRoute } from "@codexsun/framework/http";
import { tradesRequestContext } from "../../request-context.js";
import { SearchAlertService } from "./search-alert.service.js";
const input = z
  .object({
    frequency: z.enum(["instant", "daily", "weekly"]),
    market: z.string().trim().min(2).max(120),
    name: z.string().trim().min(2).max(160),
    product: z.string().trim().min(2).max(180)
  })
  .strict();
const record = input.extend({
  actorEmail: z.string(),
  createdAt: z.string(),
  id: z.number(),
  status: z.enum(["active", "paused"]),
  uuid: z.string().length(8)
});
const params = z.object({ uuid: z.string().length(8) });
export async function registerSearchAlertRoutes(app: FastifyInstance) {
  registerContractRoute(app, {
    method: "GET",
    url: "/b2b/search-alerts",
    schemas: { response: z.array(record) },
    handler: ({ request }) => new SearchAlertService(tradesRequestContext(request)).list()
  });
  registerContractRoute(app, {
    method: "POST",
    url: "/b2b/search-alerts",
    schemas: { body: input, response: record },
    handler: ({ body, request }) =>
      new SearchAlertService(tradesRequestContext(request)).create(body)
  });
  registerContractRoute(app, {
    method: "PUT",
    url: "/b2b/search-alerts/:uuid/status",
    schemas: {
      body: z.object({ status: z.enum(["active", "paused"]) }).strict(),
      params,
      response: z.object({ status: z.enum(["active", "paused"]), uuid: z.string() })
    },
    handler: ({ body, params, request }) =>
      new SearchAlertService(tradesRequestContext(request)).setStatus(params.uuid, body.status)
  });
  registerContractRoute(app, {
    method: "DELETE",
    url: "/b2b/search-alerts/:uuid",
    schemas: { params, response: z.object({ deleted: z.boolean(), uuid: z.string() }) },
    handler: ({ params, request }) =>
      new SearchAlertService(tradesRequestContext(request)).remove(params.uuid)
  });
}
