import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { registerContractRoute } from "@codexsun/framework/http";
import { tradesRequestContext } from "../../request-context.js";
import { SourcingRequirementService } from "./sourcing-requirement.service.js";
const response = z.object({
  buyerEmail: z.string(),
  category: z.string(),
  createdAt: z.string(),
  description: z.string(),
  destination: z.string(),
  id: z.number(),
  quantity: z.number(),
  status: z.enum(["draft", "live", "closed"]),
  targetDate: z.string(),
  title: z.string(),
  uuid: z.string()
});
const body = z
  .object({
    category: z.string().trim().min(2).max(120),
    description: z.string().trim().min(20).max(5000),
    destination: z.string().trim().min(2).max(160),
    quantity: z.number().positive(),
    targetDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/u),
    title: z.string().trim().min(5).max(180)
  })
  .strict();
export async function registerSourcingRequirementRoutes(app: FastifyInstance) {
  registerContractRoute(app, {
    method: "GET",
    url: "/b2b/requirements",
    schemas: { response: z.array(response) },
    handler: ({ request }) => new SourcingRequirementService(tradesRequestContext(request)).list()
  });
  registerContractRoute(app, {
    method: "GET",
    url: "/backoffice/b2b/requirements",
    schemas: { response: z.array(response) },
    handler: ({ request }) =>
      new SourcingRequirementService(tradesRequestContext(request)).listForOperations()
  });
  registerContractRoute(app, {
    method: "POST",
    url: "/b2b/requirements",
    schemas: { body, response },
    handler: ({ body: input, request }) =>
      new SourcingRequirementService(tradesRequestContext(request)).create(input)
  });
}
