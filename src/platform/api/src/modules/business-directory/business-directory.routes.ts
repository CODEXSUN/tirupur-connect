import { registerContractRoute } from "@codexsun/framework/http";
import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { tradesRequestContext } from "../../request-context.js";
import { BusinessDirectoryService } from "./business-directory.service.js";

const state = z.enum([
  "unverified",
  "basic_verified",
  "business_verified",
  "capability_verified",
  "fully_verified"
]);
const response = z.object({
  capabilities: z.array(z.string()),
  city: z.string(),
  country: z.string(),
  createdAt: z.string(),
  description: z.string(),
  id: z.number(),
  kind: z.enum(["buyer", "supplier", "both"]),
  legalName: z.string(),
  markets: z.array(z.string()),
  membershipRole: z.enum(["owner", "manager", "member"]).nullable(),
  publicName: z.string(),
  status: z.enum(["draft", "published", "suspended"]),
  uuid: z.string().uuid(),
  verificationState: state,
  website: z.string()
});
const body = z
  .object({
    capabilities: z.array(z.string().trim().min(2).max(120)).max(30),
    city: z.string().trim().min(2).max(120),
    country: z.string().trim().min(2).max(120),
    description: z.string().trim().min(20).max(5000),
    kind: z.enum(["buyer", "supplier", "both"]),
    legalName: z.string().trim().min(2).max(180),
    markets: z.array(z.string().trim().min(2).max(120)).max(30),
    publicName: z.string().trim().min(2).max(180),
    website: z.union([z.literal(""), z.string().url().max(320)])
  })
  .strict();
const params = z.object({ uuid: z.string().uuid() });

export async function registerBusinessDirectoryRoutes(app: FastifyInstance) {
  registerContractRoute(app, {
    method: "GET",
    url: "/b2b/businesses",
    schemas: { response: z.array(response) },
    handler: ({ request }) =>
      new BusinessDirectoryService(tradesRequestContext(request)).listPublished()
  });
  registerContractRoute(app, {
    method: "GET",
    url: "/b2b/businesses/:uuid",
    schemas: { params, response },
    handler: ({ params: value, request }) =>
      new BusinessDirectoryService(tradesRequestContext(request)).getPublished(value.uuid)
  });
  registerContractRoute(app, {
    method: "GET",
    url: "/b2b/my-businesses",
    schemas: { response: z.array(response) },
    handler: ({ request }) =>
      new BusinessDirectoryService(tradesRequestContext(request)).listOwned()
  });
  registerContractRoute(app, {
    method: "GET",
    url: "/b2b/my-businesses/:uuid",
    schemas: { params, response },
    handler: ({ params: value, request }) =>
      new BusinessDirectoryService(tradesRequestContext(request)).getOwned(value.uuid)
  });
  registerContractRoute(app, {
    method: "POST",
    url: "/b2b/businesses",
    schemas: { body, response },
    handler: ({ body: input, request }) =>
      new BusinessDirectoryService(tradesRequestContext(request)).create(input)
  });
  registerContractRoute(app, {
    method: "PUT",
    url: "/b2b/businesses/:uuid",
    schemas: { body, params, response },
    handler: ({ body: input, params: value, request }) =>
      new BusinessDirectoryService(tradesRequestContext(request)).update(value.uuid, input)
  });
  registerContractRoute(app, {
    method: "POST",
    url: "/b2b/businesses/:uuid/publish",
    schemas: { params, response },
    handler: ({ params: value, request }) =>
      new BusinessDirectoryService(tradesRequestContext(request)).publish(value.uuid)
  });
}
