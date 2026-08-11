import { registerContractRoute } from "@codexsun/framework/http";
import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { tradesRequestContext } from "../../request-context.js";
import { ProductService } from "./product.service.js";
const params = z.object({ uuid: z.string().length(8) });
const sub = z.object({ subcategoryUuid: z.string().length(8) });
const body = z
  .object({
    subcategoryUuid: z.string().length(8),
    name: z.string().trim().min(2).max(180),
    description: z.string().trim().min(2).max(5000),
    imagePath: z.string().trim().min(1).max(500),
    minimumPrice: z.number().nonnegative(),
    maximumPrice: z.number().nonnegative(),
    currency: z.string().length(3),
    minimumOrderQuantity: z.number().positive(),
    unit: z.string().trim().min(1).max(40)
  })
  .strict();
const response = body.extend({
  id: z.number(),
  uuid: z.string().length(8),
  status: z.enum(["active", "suspended"]),
  createdAt: z.string()
});
export async function registerProductRoutes(app: FastifyInstance) {
  registerContractRoute(app, {
    method: "GET",
    url: "/b2b/product-subcategories/:subcategoryUuid/products",
    schemas: { params: sub, response: z.array(response) },
    handler: ({ params: i, request }) =>
      new ProductService(tradesRequestContext(request)).list(i.subcategoryUuid)
  });
  registerContractRoute(app, {
    method: "POST",
    url: "/b2b/products",
    schemas: { body, response },
    handler: ({ body: i, request }) => new ProductService(tradesRequestContext(request)).create(i)
  });
  registerContractRoute(app, {
    method: "PUT",
    url: "/b2b/products/:uuid",
    schemas: { params, body, response },
    handler: ({ params: r, body: i, request }) =>
      new ProductService(tradesRequestContext(request)).update(r.uuid, i)
  });
  registerContractRoute(app, {
    method: "PATCH",
    url: "/b2b/products/:uuid/status",
    schemas: {
      params,
      body: z.object({ status: z.enum(["active", "suspended"]) }),
      response: z.object({ updated: z.boolean() })
    },
    handler: ({ params: r, body: i, request }) =>
      new ProductService(tradesRequestContext(request)).status(r.uuid, i.status)
  });
  registerContractRoute(app, {
    method: "DELETE",
    url: "/b2b/products/:uuid",
    schemas: { params, response: z.object({ deleted: z.boolean() }) },
    handler: ({ params: r, request }) =>
      new ProductService(tradesRequestContext(request)).remove(r.uuid)
  });
}
