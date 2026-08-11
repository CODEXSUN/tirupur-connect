import { registerContractRoute } from "@codexsun/framework/http";
import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { tradesRequestContext } from "../../request-context.js";
import { BusinessVerificationService } from "./business-verification.service.js";

const requestedState = z.enum([
  "basic_verified",
  "business_verified",
  "capability_verified",
  "fully_verified"
]);
const evidence = z
  .object({
    kind: z.enum([
      "business_registration",
      "tax_registration",
      "factory_address",
      "certification",
      "export_record"
    ]),
    reference: z.string().trim().min(2).max(320),
    filePath: z.string().trim().min(2).max(500)
  })
  .strict();
const response = z.object({
  businessUuid: z.string().uuid(),
  createdAt: z.string(),
  decidedAt: z.string().nullable(),
  decisionNote: z.string(),
  evidence: z.array(evidence),
  id: z.number(),
  requestedState,
  reviewerEmail: z.string(),
  status: z.enum(["draft", "submitted", "under_review", "approved", "rejected"]),
  submittedBy: z.string().email(),
  uuid: z.string().uuid()
});
const params = z.object({ uuid: z.string().uuid() });

export async function registerBusinessVerificationRoutes(app: FastifyInstance) {
  registerContractRoute(app, {
    method: "GET",
    url: "/b2b/verifications",
    schemas: { response: z.array(response) },
    handler: ({ request }) =>
      new BusinessVerificationService(tradesRequestContext(request)).listOwned()
  });
  registerContractRoute(app, {
    method: "POST",
    url: "/b2b/verifications",
    schemas: {
      body: z
        .object({
          businessUuid: z.string().uuid(),
          requestedState,
          evidence: z.array(evidence).min(1).max(20)
        })
        .strict(),
      response
    },
    handler: ({ body, request }) =>
      new BusinessVerificationService(tradesRequestContext(request)).submit(body)
  });
  registerContractRoute(app, {
    method: "GET",
    url: "/backoffice/b2b/verifications",
    schemas: { response: z.array(response) },
    handler: ({ request }) =>
      new BusinessVerificationService(tradesRequestContext(request)).listForReview()
  });
  registerContractRoute(app, {
    method: "POST",
    url: "/backoffice/b2b/verifications/:uuid/decision",
    schemas: {
      params,
      body: z
        .object({
          decision: z.enum(["approve", "reject"]),
          note: z.string().trim().min(10).max(2000)
        })
        .strict(),
      response
    },
    handler: ({ body, params: value, request }) =>
      new BusinessVerificationService(tradesRequestContext(request)).decide(value.uuid, body)
  });
}
