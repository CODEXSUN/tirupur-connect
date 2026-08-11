import { mkdir, writeFile } from "node:fs/promises";
import { extname } from "node:path";
import type { FastifyInstance } from "fastify";
import { AppError } from "@codexsun/framework/errors";
import { ok } from "@codexsun/framework/http";
import { z } from "zod";
import { identityContext } from "../../auth/identity-context.js";
import {
  catalogMediaPublicPath,
  catalogMediaStorageRoot,
  resolveInsideCatalogMedia
} from "./category-media.storage.js";

const payload = z.object({
  collection: z.enum(["categories", "subcategories", "products"]),
  dataUrl: z.string().max(8_000_000),
  fileName: z.string().trim().min(1).max(180)
});
const allowed = new Map([
  ["image/jpeg", ".jpg"],
  ["image/png", ".png"],
  ["image/webp", ".webp"]
]);

export async function registerCategoryMediaRoutes(app: FastifyInstance) {
  app.post("/backoffice/catalog/media", { bodyLimit: 8_500_000 }, async (request) => {
    const context = identityContext(request);
    const actor = await context.actorUser();
    if (!actor || !["admin", "manager"].includes(actor.role))
      throw AppError.forbidden("Back-office access is required.");
    const input = payload.parse(request.body);
    const match = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/u.exec(input.dataUrl);
    if (!match?.[1] || !match[2]) throw AppError.validation("Select a JPEG, PNG or WebP image.");
    const extension = allowed.get(match[1]);
    if (!extension) throw AppError.validation("Unsupported category image type.");
    const bytes = Buffer.from(match[2], "base64");
    if (bytes.length === 0 || bytes.length > 5_000_000)
      throw AppError.validation("Category images must be 5 MB or smaller.");
    const baseName =
      input.fileName
        .replace(extname(input.fileName), "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/gu, "-")
        .replace(/^-|-$/gu, "")
        .slice(0, 60) || "category";
    const fileName = `${baseName}-${Date.now().toString(36)}${extension}`;
    const directory = catalogMediaStorageRoot(input.collection);
    await mkdir(directory, { recursive: true });
    await writeFile(resolveInsideCatalogMedia(input.collection, fileName), bytes, { flag: "wx" });
    return ok(
      { path: catalogMediaPublicPath(input.collection, fileName) },
      { requestId: request.id }
    );
  });
}
