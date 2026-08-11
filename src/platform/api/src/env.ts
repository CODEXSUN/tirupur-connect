import { loadEnv } from "@codexsun/framework/env";
import { z } from "zod";

const envSchema = z
  .object({
    NODE_ENV: z.enum(["development", "test", "staging", "production"]).default("development"),
    AUTH_MODE: z.enum(["cookie", "jwt", "hybrid"]).default("jwt"),
    PLATFORM_API_PORT: z.coerce.number().int().positive(),
    PLATFORM_API_URL: z.string().url("PLATFORM_API_URL must be a valid URL"),
    PLATFORM_WEB_PORT: z.coerce.number().int().positive().default(7330),
    PLATFORM_WEB_ORIGIN: z.string().url("PLATFORM_WEB_ORIGIN must be a valid URL"),
    PLATFORM_WEB_ORIGINS: z.string().default(""),
    PLATFORM_WEB_HEALTH_URL: z.union([z.literal(""), z.string().url()]).default(""),
    DB_HOST: z.string().default("127.0.0.1"),
    DB_PORT: z.coerce.number().int().positive(),
    DB_USER: z.string().min(1, "DB_USER is required"),
    DB_PASSWORD: z.string(),
    DB_DRIVER: z.enum(["mariadb", "mysql2"]).default("mariadb"),
    DB_NAME: z.string().min(1, "DB_NAME is required"),
    STORAGE_ROOT: z.string().trim().min(1).default("storage/app"),
    REDIS_ENABLED: z.enum(["0", "1"]).default("0"),
    REDIS_URL: z.union([z.literal(""), z.string().url("REDIS_URL must be a valid Redis URL")]),
    TRADES_DB_FRESH_ON_START: z.enum(["0", "1"]).default("0"),
    TRADES_DB_RESET_CONFIRM: z.string().default(""),
    TRADES_ALLOW_PRODUCTION_DB_RESET: z.enum(["0", "1"]).default("0"),
    DEV_AUTO_LOGIN: z.enum(["0", "1"]).default("0"),
    INITIAL_ADMIN_EMAIL: z.string().default(""),
    INITIAL_ADMIN_NAME: z.string().default(""),
    INITIAL_ADMIN_PASSWORD: z.string().default(""),
    JWT_SECRET: z.string().min(1, "JWT_SECRET is required")
  })
  .superRefine((value, context) => {
    if (value.REDIS_ENABLED === "1" && !value.REDIS_URL) {
      context.addIssue({
        code: "custom",
        message: "REDIS_URL is required when REDIS_ENABLED=1",
        path: ["REDIS_URL"]
      });
    }
  });

export const env = loadEnv(envSchema);
