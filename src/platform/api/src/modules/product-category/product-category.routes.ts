import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { registerContractRoute } from "@codexsun/framework/http";
import { tradesRequestContext } from "../../request-context.js";
import { ProductCategoryService } from "./product-category.service.js";
const input = z.object({
  description: z.string().trim().min(2).max(300),
  imagePath: z.string().trim().min(1).max(500),
  name: z.string().trim().min(2).max(140)
});
const response = input.extend({
  createdAt: z.string(),
  id: z.number(),
  status: z.enum(["active", "suspended"]),
  uuid: z.string().length(8)
});
const params = z.object({ uuid: z.string().length(8) });
export async function registerProductCategoryRoutes(app: FastifyInstance) {
  registerContractRoute(app, {
    method: "GET",
    url: "/b2b/product-categories",
    schemas: { response: z.array(response) },
    handler: ({ request }) => new ProductCategoryService(tradesRequestContext(request)).list()
  });
  registerContractRoute(app, {
    method: "GET",
    url: "/b2b/product-categories/:uuid",
    schemas: { params, response },
    handler: ({ params: route, request }) =>
      new ProductCategoryService(tradesRequestContext(request)).get(route.uuid)
  });
  registerContractRoute(app, {
    method: "POST",
    url: "/b2b/product-categories",
    schemas: { body: input, response },
    handler: ({ body, request }) =>
      new ProductCategoryService(tradesRequestContext(request)).create(body)
  });
  registerContractRoute(app, {
    method: "PUT",
    url: "/b2b/product-categories/:uuid",
    schemas: { body: input, params, response },
    handler: ({ body, params: route, request }) =>
      new ProductCategoryService(tradesRequestContext(request)).update(route.uuid, body)
  });
  registerContractRoute(app, {
    method: "PATCH",
    url: "/b2b/product-categories/:uuid/status",
    schemas: {
      body: z.object({ status: z.enum(["active", "suspended"]) }),
      params,
      response: z.object({ status: z.enum(["active", "suspended"]), uuid: z.string() })
    },
    handler: ({ body, params: route, request }) =>
      new ProductCategoryService(tradesRequestContext(request)).setStatus(route.uuid, body.status)
  });
  registerContractRoute(app, {
    method: "DELETE",
    url: "/b2b/product-categories/:uuid",
    schemas: { params, response: z.object({ deleted: z.boolean(), uuid: z.string() }) },
    handler: ({ params: route, request }) =>
      new ProductCategoryService(tradesRequestContext(request)).remove(route.uuid)
  });
}
