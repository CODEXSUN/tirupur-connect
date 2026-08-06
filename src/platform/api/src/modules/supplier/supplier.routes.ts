import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { registerContractRoute } from "@codexsun/framework/http";
import { tradesRequestContext } from "../../request-context.js";
import { SupplierService } from "./supplier.service.js";
const response = z.object({
  capabilities: z.array(z.string()),
  capacity: z.string(),
  capacityValue: z.number(),
  certifications: z.array(z.string()),
  createdAt: z.string(),
  id: z.number(),
  leadTime: z.string(),
  market: z.string(),
  markets: z.array(z.string()),
  moq: z.string(),
  name: z.string(),
  since: z.string(),
  specialty: z.string(),
  status: z.enum(["active", "suspended"]),
  uuid: z.string().length(8)
});
export async function registerSupplierRoutes(app: FastifyInstance) {
  registerContractRoute(app, {
    method: "GET",
    url: "/b2b/suppliers",
    schemas: { response: z.array(response) },
    handler: ({ request }) => new SupplierService(tradesRequestContext(request)).list()
  });
  registerContractRoute(app, {
    method: "GET",
    url: "/b2b/suppliers/:uuid",
    schemas: { params: z.object({ uuid: z.string().length(8) }), response },
    handler: ({ params, request }) =>
      new SupplierService(tradesRequestContext(request)).get(params.uuid)
  });
}
