import { defineModule } from "@codexsun/framework/modules";
import type { FastifyInstance } from "fastify";
import { registerCategoryMediaRoutes } from "./category-media.routes.js";
import { ensureCategoryMediaStorage } from "./category-media.storage.js";

export const categoryMediaModule = defineModule<{ app: FastifyInstance }>({
  key: "catalog.category-media",
  label: "Category Media",
  register: async ({ app }) => {
    const publicLink = await ensureCategoryMediaStorage();
    console.info(`[storage.ready] category-media ${publicLink.status} ${publicLink.link}`);
    await registerCategoryMediaRoutes(app);
  }
});
