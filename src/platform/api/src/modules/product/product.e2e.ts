import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { sql } from "kysely";
import { createApp } from "../../app.js";
import { signAuthToken } from "../../auth/jwt.js";
import { getTradesDatabase } from "../../database/trades-database.js";

const app = await createApp();
const database = getTradesDatabase();
const suffix = randomUUID().slice(0, 8);
let categoryUuid = "";
let subcategoryUuid = "";
let productUuid = "";

try {
  const admin = await database
    .selectFrom("users")
    .select(["uuid", "email", "name", "role"])
    .where("role", "=", "admin")
    .where("status", "=", "active")
    .executeTakeFirstOrThrow();
  const token = signAuthToken({
    email: admin.email,
    name: admin.name,
    role: admin.role,
    userId: admin.uuid
  });

  const category = await request("POST", "/b2b/product-categories", token, {
    name: `E2E Category ${suffix}`,
    description: "E2E category drill-down",
    imagePath: "/images/categories/tshirts-polos.jpg"
  });
  assert.equal(category.statusCode, 200);
  categoryUuid = category.json().data.uuid;

  const subcategory = await request("POST", "/b2b/product-subcategories", token, {
    categoryUuid,
    name: `E2E Subcategory ${suffix}`,
    description: "E2E subcategory drill-down",
    imagePath: "/images/categories/tshirts-polos.jpg"
  });
  assert.equal(subcategory.statusCode, 200);
  subcategoryUuid = subcategory.json().data.uuid;

  const product = await request("POST", "/b2b/products", token, {
    subcategoryUuid,
    name: `E2E Product ${suffix}`,
    description: "E2E product with an indicative price range",
    imagePath: "/images/categories/tshirts-polos.jpg",
    minimumPrice: 125,
    maximumPrice: 225,
    currency: "INR",
    minimumOrderQuantity: 100,
    unit: "pieces"
  });
  assert.equal(product.statusCode, 200);
  productUuid = product.json().data.uuid;

  const subcategories = await request(
    "GET",
    `/b2b/product-categories/${categoryUuid}/subcategories`,
    token
  );
  assert.equal(subcategories.statusCode, 200);
  assert.equal(subcategories.json().data[0].uuid, subcategoryUuid);
  assert.equal(subcategories.json().data[0].productCount, 1);

  const products = await request(
    "GET",
    `/b2b/product-subcategories/${subcategoryUuid}/products`,
    token
  );
  assert.equal(products.statusCode, 200);
  assert.equal(products.json().data[0].uuid, productUuid);
  assert.equal(products.json().data[0].minimumPrice, 125);
  assert.equal(products.json().data[0].maximumPrice, 225);
  console.info("Catalog drill-down E2E passed: category -> subcategory -> product with pricing.");
} finally {
  if (productUuid) await sql`DELETE FROM b2b_products WHERE uuid=${productUuid}`.execute(database);
  if (subcategoryUuid)
    await sql`DELETE FROM b2b_product_subcategories WHERE uuid=${subcategoryUuid}`.execute(
      database
    );
  if (categoryUuid)
    await sql`DELETE FROM b2b_product_categories WHERE uuid=${categoryUuid}`.execute(database);
  await app.close();
}

async function request(method: "GET" | "POST", url: string, token: string, payload?: unknown) {
  return app.inject({
    method,
    url,
    headers: {
      authorization: `Bearer ${token}`,
      ...(payload === undefined ? {} : { "content-type": "application/json" })
    },
    ...(payload === undefined ? {} : { payload: JSON.stringify(payload) })
  });
}
