import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { registerContractRoute } from "@codexsun/framework/http";
import { tradesRequestContext } from "../../request-context.js";
import { SupplierContactRequestService } from "./supplier-contact-request.service.js";
const body = z
  .object({
    callbackDate: z.string().optional(),
    callbackTime: z.string().optional(),
    company: z.string().trim().min(2).max(180),
    deliveryDate: z.string().optional(),
    details: z.string().trim().min(10).max(5000),
    email: z.string().email(),
    kind: z.enum(["enquiry", "callback"]),
    name: z.string().trim().min(2).max(160),
    phone: z.string().trim().min(6).max(80),
    product: z.string().optional(),
    quantity: z.string().optional(),
    supplierUuid: z.string().length(8),
    targetMarket: z.string().optional()
  })
  .strict();
const response = body.extend({
  actorEmail: z.string(),
  createdAt: z.string(),
  id: z.number(),
  status: z.enum(["submitted", "contacted", "closed"]),
  uuid: z.string().length(8)
});
export async function registerSupplierContactRequestRoutes(app: FastifyInstance) {
  registerContractRoute(app, {
    method: "POST",
    url: "/b2b/supplier-contact-requests",
    schemas: { body, response },
    handler: ({ body: input, request }) =>
      new SupplierContactRequestService(tradesRequestContext(request)).create(input)
  });
}
