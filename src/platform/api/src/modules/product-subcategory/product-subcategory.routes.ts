import { registerContractRoute } from "@codexsun/framework/http";
import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { tradesRequestContext } from "../../request-context.js";
import { ProductSubcategoryService } from "./product-subcategory.service.js";
const params = z.object({ uuid: z.string().length(8) });
const categoryParams = z.object({ categoryUuid: z.string().length(8) });
const body = z
  .object({
    categoryUuid: z.string().length(8),
    name: z.string().trim().min(2).max(140),
    description: z.string().trim().min(2).max(500),
    imagePath: z.string().trim().min(1).max(500)
  })
  .strict();
const response = body.extend({
  id: z.number(),
  uuid: z.string().length(8),
  status: z.enum(["active", "suspended"]),
  createdAt: z.string(),
  productCount: z.number()
});
export async function registerProductSubcategoryRoutes(app: FastifyInstance) {
  registerContractRoute(app, {
    method: "GET",
    url: "/b2b/product-categories/:categoryUuid/subcategories",
    schemas: { params: categoryParams, response: z.array(response) },
    handler: ({ params: input, request }) =>
      new ProductSubcategoryService(tradesRequestContext(request)).list(input.categoryUuid)
  });
  registerContractRoute(app, {
    method: "GET",
    url: "/b2b/product-subcategories/:uuid",
    schemas: { params, response },
    handler: ({ params: input, request }) =>
      new ProductSubcategoryService(tradesRequestContext(request)).get(input.uuid)
  });
  registerContractRoute(app, {
    method: "POST",
    url: "/b2b/product-subcategories",
    schemas: { body, response },
    handler: ({ body: input, request }) =>
      new ProductSubcategoryService(tradesRequestContext(request)).create(input)
  });
  registerContractRoute(app, {
    method: "PUT",
    url: "/b2b/product-subcategories/:uuid",
    schemas: { params, body, response },
    handler: ({ params: route, body: input, request }) =>
      new ProductSubcategoryService(tradesRequestContext(request)).update(route.uuid, input)
  });
  registerContractRoute(app, {
    method: "PATCH",
    url: "/b2b/product-subcategories/:uuid/status",
    schemas: {
      params,
      body: z.object({ status: z.enum(["active", "suspended"]) }),
      response: z.object({ updated: z.boolean() })
    },
    handler: ({ params: route, body: input, request }) =>
      new ProductSubcategoryService(tradesRequestContext(request)).status(route.uuid, input.status)
  });
  registerContractRoute(app, {
    method: "DELETE",
    url: "/b2b/product-subcategories/:uuid",
    schemas: { params, response: z.object({ deleted: z.boolean() }) },
    handler: ({ params: route, request }) =>
      new ProductSubcategoryService(tradesRequestContext(request)).remove(route.uuid)
  });
}
