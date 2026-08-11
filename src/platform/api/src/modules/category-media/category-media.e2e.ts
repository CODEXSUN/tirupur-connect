import assert from "node:assert/strict";
import { readFile, stat, unlink } from "node:fs/promises";
import { join } from "node:path";
import { createApp } from "../../app.js";
import { signAuthToken } from "../../auth/jwt.js";
import { getTradesDatabase } from "../../database/trades-database.js";
import { catalogMediaStorageRoot, workspaceRoot } from "./category-media.storage.js";

const app = await createApp();
const database = getTradesDatabase();
let uploadedPath = "";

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
  const fixture = await readFile(
    join(
      workspaceRoot(),
      "src",
      "platform",
      "web",
      "public",
      "images",
      "categories",
      "tshirts-polos.jpg"
    )
  );
  const response = await app.inject({
    method: "POST",
    url: "/backoffice/catalog/media",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    payload: JSON.stringify({
      collection: "categories",
      dataUrl: `data:image/jpeg;base64,${fixture.toString("base64")}`,
      fileName: "category-media-e2e.jpg"
    })
  });

  assert.equal(response.statusCode, 200);
  const publicPath = response.json().data.path as string;
  assert.match(publicPath, /^\/storage\/catalog\/categories\/category-media-e2e-[a-z0-9]+\.jpg$/u);
  uploadedPath = join(catalogMediaStorageRoot("categories"), publicPath.split("/").at(-1) ?? "");
  assert.equal((await stat(uploadedPath)).size, fixture.length);
  console.info("Category Media E2E passed: root storage upload and public storage binding.");
} finally {
  if (uploadedPath) await unlink(uploadedPath).catch(() => undefined);
  await app.close();
}
