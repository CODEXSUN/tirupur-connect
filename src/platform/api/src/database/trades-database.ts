import { existsSync, writeFileSync } from "node:fs";
import { createConnection } from "mysql2/promise";
import { createPool, type PoolOptions } from "mysql2";
import { Kysely, MysqlDialect, sql } from "kysely";
import { env } from "../env.js";
import { migratePermissionModule } from "../modules/permission/permission.migration.js";
import { seedPermissionModule } from "../modules/permission/permission.seed.js";
import { migrateRoleModule } from "../modules/role/role.migration.js";
import { seedRoleModule } from "../modules/role/role.seed.js";
import { migrateUserModule } from "../modules/user/user.migration.js";
import { seedUserModule } from "../modules/user/user.seed.js";
import { migrateUserRoleModule } from "../modules/user-role/user-role.migration.js";
import { seedUserRoleModule } from "../modules/user-role/user-role.seed.js";
import { migrateRolePermissionModule } from "../modules/role-permission/role-permission.migration.js";
import { seedRolePermissionModule } from "../modules/role-permission/role-permission.seed.js";
import { migrateSourcingRequirementModule } from "../modules/sourcing-requirement/index.js";
import { seedSourcingRequirementModule } from "../modules/sourcing-requirement/index.js";
import { migrateSupplierModule } from "../modules/supplier/index.js";
import {
  migrateSupplierContactRequestModule,
  seedSupplierContactRequestModule
} from "../modules/supplier-contact-request/index.js";
import { migrateSearchAlertModule, seedSearchAlertModule } from "../modules/search-alert/index.js";
import {
  migrateProductCategoryModule,
  seedProductCategoryModule
} from "../modules/product-category/index.js";
import {
  migrateBusinessDirectoryModule,
  seedBusinessDirectoryModule
} from "../modules/business-directory/index.js";
import {
  migrateBusinessVerificationModule,
  seedBusinessVerificationModule
} from "../modules/business-verification/index.js";
import { assertDatabaseName, quoteIdentifier } from "./database-utils.js";
import type { TradesDatabase } from "./schema.js";
import { migrateAuditLogModule, seedAuditLogModule } from "../modules/audit-log/index.js";
import {
  migrateProductSubcategoryModule,
  seedProductSubcategoryModule
} from "../modules/product-subcategory/index.js";
import { migrateProductModule, seedProductModule } from "../modules/product/index.js";

let database: Kysely<TradesDatabase> | null = null;
let bootstrapped = false;

export const tradesMigrationOrder = Object.freeze([
  "identity.role",
  "identity.permission",
  "identity.user",
  "identity.user-role",
  "identity.role-permission",
  "platform.audit-log",
  "b2b.business-directory",
  "b2b.business-verification",
  "b2b.product-category",
  "b2b.product-subcategory",
  "b2b.product",
  "b2b.supplier",
  "b2b.supplier-contact-request",
  "b2b.search-alert",
  "b2b.sourcing-requirement"
]);

export const tradesSeedOrder = Object.freeze([
  "identity.role",
  "identity.permission",
  "identity.user",
  "identity.user-role",
  "identity.role-permission",
  "platform.audit-log",
  "b2b.business-directory",
  "b2b.business-verification",
  "b2b.product-category",
  "b2b.product-subcategory",
  "b2b.product",
  "b2b.supplier-contact-request",
  "b2b.search-alert",
  "b2b.sourcing-requirement"
]);

export function tradesDatabaseName() {
  return assertDatabaseName(env.DB_NAME, "Tirupur Connect database name");
}

export function tradesDatabaseConfig() {
  return {
    database: tradesDatabaseName(),
    host: env.DB_HOST,
    password: env.DB_PASSWORD,
    port: env.DB_PORT,
    user: env.DB_USER
  };
}

export function getTradesDatabase() {
  if (!database) {
    database = new Kysely<TradesDatabase>({
      dialect: new MysqlDialect({
        pool: createPool({
          ...tradesDatabaseConfig(),
          connectionLimit: 10,
          timezone: "Z"
        } satisfies PoolOptions)
      })
    });
  }
  return database;
}

export async function bootstrapTradesDatabase() {
  if (bootstrapped || process.env.TRADES_DEV_SKIP_DB === "1") return;
  if (env.TRADES_DB_FRESH_ON_START === "1") {
    const sessionFile = process.env.TRADES_DB_FRESH_SESSION_FILE;
    if (!sessionFile || !existsSync(sessionFile)) {
      await resetTradesDatabase();
      if (sessionFile) writeFileSync(sessionFile, new Date().toISOString(), "utf8");
      return;
    }
  }
  await createTradesDatabase();
  await migrateTradesDatabase();
  await seedTradesDatabase();
  bootstrapped = true;
  console.info(`[database] Tirupur Connect database ready: "${tradesDatabaseName()}"`);
}

export async function createTradesDatabase() {
  const connection = await createConnection({
    host: env.DB_HOST,
    password: env.DB_PASSWORD,
    port: env.DB_PORT,
    user: env.DB_USER,
    timezone: "Z"
  });
  try {
    await connection.query(
      `CREATE DATABASE IF NOT EXISTS ${quoteIdentifier(tradesDatabaseName())} CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    );
  } finally {
    await connection.end();
  }
}

export async function migrateTradesDatabase() {
  const db = getTradesDatabase();
  await sql
    .raw(
      `CREATE TABLE IF NOT EXISTS schema_migrations (
        id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(160) NOT NULL UNIQUE,
        applied_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
      ) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    )
    .execute(db);
  await migrateRoleModule(db);
  await migratePermissionModule(db);
  await migrateUserModule(db);
  await migrateUserRoleModule(db);
  await migrateRolePermissionModule(db);
  await migrateAuditLogModule(db);
  await migrateBusinessDirectoryModule(db);
  await migrateBusinessVerificationModule(db);
  await migrateProductCategoryModule(db);
  await migrateProductSubcategoryModule(db);
  await migrateProductModule(db);
  await migrateSupplierModule(db);
  await migrateSupplierContactRequestModule(db);
  await migrateSearchAlertModule(db);
  await migrateSourcingRequirementModule(db);
  await recordBusinessMigrations(db);
}

export async function seedTradesDatabase() {
  const db = getTradesDatabase();
  await seedRoleModule(db);
  await seedPermissionModule(db);
  await seedUserModule(db);
  await seedUserRoleModule(db);
  await seedRolePermissionModule(db);
  await seedAuditLogModule(db);
  await seedBusinessDirectoryModule(db);
  await seedBusinessVerificationModule(db);
  await seedProductCategoryModule(db);
  await seedProductSubcategoryModule(db);
  await seedProductModule(db);
  await seedSupplierContactRequestModule(db);
  await seedSearchAlertModule(db);
  await seedSourcingRequirementModule(db);
}

async function recordBusinessMigrations(db: Kysely<TradesDatabase>) {
  await db
    .insertInto("schema_migrations")
    .ignore()
    .values(
      [
        "b2b.product-category",
        "b2b.product-subcategory",
        "b2b.product",
        "platform.audit-log",
        "b2b.business-directory",
        "b2b.business-verification",
        "b2b.supplier",
        "b2b.supplier-contact-request",
        "b2b.search-alert",
        "b2b.sourcing-requirement"
      ].map((name) => ({
        name
      }))
    )
    .execute();
}

export async function closeTradesDatabase() {
  if (database) await database.destroy();
  database = null;
  bootstrapped = false;
}

export async function resetTradesDatabase() {
  assertDestructiveDatabaseAction();
  await closeTradesDatabase();
  const connection = await createConnection({
    host: env.DB_HOST,
    password: env.DB_PASSWORD,
    port: env.DB_PORT,
    user: env.DB_USER,
    timezone: "Z"
  });
  try {
    await connection.query(`DROP DATABASE IF EXISTS ${quoteIdentifier(tradesDatabaseName())}`);
  } finally {
    await connection.end();
  }
  await createTradesDatabase();
  await migrateTradesDatabase();
  await seedTradesDatabase();
  bootstrapped = true;
}

function assertDestructiveDatabaseAction() {
  if (env.TRADES_DB_RESET_CONFIRM !== "DROP_DATABASE") {
    throw new Error(
      "Set TRADES_DB_RESET_CONFIRM=DROP_DATABASE to reset the Tirupur Connect database."
    );
  }
  if (env.NODE_ENV === "production" && env.TRADES_ALLOW_PRODUCTION_DB_RESET !== "1") {
    throw new Error("Production database reset is disabled.");
  }
}
