import { createApiApp, registerHealthRoute, registerRequestLogging } from "@codexsun/framework/api";
import type { HealthCheck } from "@codexsun/framework/health";
import { registerModules } from "@codexsun/framework/modules";
import { registerAuthRoutes } from "./auth/auth.routes.js";
import { bootstrapTradesDatabase, closeTradesDatabase } from "./database/trades-database.js";
import { env } from "./env.js";
import { checkRedis } from "./database/redis-health.js";
import { permissionModule } from "./modules/permission/index.js";
import { rolePermissionModule } from "./modules/role-permission/index.js";
import { roleModule } from "./modules/role/index.js";
import { userRoleModule } from "./modules/user-role/index.js";
import { userModule } from "./modules/user/index.js";
import { sourcingRequirementModule } from "./modules/sourcing-requirement/index.js";
import { categoryMediaModule } from "./modules/category-media/index.js";
import { supplierContactRequestModule } from "./modules/supplier-contact-request/index.js";
import { searchAlertModule } from "./modules/search-alert/index.js";
import { productCategoryModule } from "./modules/product-category/index.js";
import { businessDirectoryModule } from "./modules/business-directory/index.js";
import { businessVerificationModule } from "./modules/business-verification/index.js";
import { auditLogModule } from "./modules/audit-log/index.js";
import { productSubcategoryModule } from "./modules/product-subcategory/index.js";
import { productModule } from "./modules/product/index.js";

const modules = [
  categoryMediaModule,
  auditLogModule,
  userModule,
  roleModule,
  permissionModule,
  userRoleModule,
  rolePermissionModule,
  businessDirectoryModule,
  businessVerificationModule,
  productCategoryModule,
  productSubcategoryModule,
  productModule,
  searchAlertModule,
  supplierContactRequestModule,
  sourcingRequirementModule
];

export async function createApp() {
  console.info("[tirupur-connect.boot] bootstrap started");
  await bootstrapTradesDatabase();

  const app = await createApiApp({
    appName: "Tirupur Connect API",
    cookieSecret: env.JWT_SECRET,
    corsOrigins: platformWebOrigins(),
    environment: env.NODE_ENV,
    shutdownHooks: [closeTradesDatabase],
    tenantContext: false
  });
  const healthChecks: HealthCheck[] = [
    {
      name: "tirupur-connect-api",
      check: () => ({
        details: {
          database: env.DB_NAME,
          modules: modules.map((module) => module.key),
          runtime: "single-client"
        },
        status: "ok"
      })
    }
  ];
  if (env.REDIS_ENABLED === "1") {
    healthChecks.push({ name: "shared-redis", check: checkSharedRedis });
  }

  registerRequestLogging(app);
  registerHealthRoute(app, healthChecks);
  await registerAuthRoutes(app);
  await registerModules(
    modules,
    { app },
    {
      onRegister: (module) => console.info(`[module.register] ${module.key}`),
      onReady: (module) => console.info(`[module.ready] ${module.key}`)
    }
  );
  console.info("[tirupur-connect.boot] bootstrap completed");

  return app;
}

async function checkSharedRedis() {
  try {
    if (!env.REDIS_URL) throw new Error("REDIS_URL is not configured.");
    return { details: await checkRedis(env.REDIS_URL), status: "ok" as const };
  } catch (error) {
    return {
      details: { reason: error instanceof Error ? error.message : "Redis health check failed" },
      status: "down" as const
    };
  }
}

function platformWebOrigins() {
  const configuredOrigins = [env.PLATFORM_WEB_ORIGIN, ...env.PLATFORM_WEB_ORIGINS.split(",")];
  if (env.NODE_ENV !== "production") {
    configuredOrigins.push(
      `http://127.0.0.1:${env.PLATFORM_WEB_PORT}`,
      `http://localhost:${env.PLATFORM_WEB_PORT}`
    );
  }

  return Array.from(
    new Set(
      configuredOrigins
        .map((origin) => origin.trim())
        .filter(Boolean)
        .flatMap(localOriginAliases)
        .map((origin) => origin.trim().replace(/\/$/u, ""))
    )
  );
}

function localOriginAliases(origin: string) {
  const origins = [origin];
  const url = new URL(origin);
  if (url.hostname === "localhost") {
    url.hostname = "127.0.0.1";
    origins.push(url.origin);
  } else if (url.hostname === "127.0.0.1") {
    url.hostname = "localhost";
    origins.push(url.origin);
  }
  return origins;
}
