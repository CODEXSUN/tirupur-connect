import { createHash } from "node:crypto";
import type { Kysely } from "kysely";
import type { TradesDatabase } from "../../database/schema.js";

const permissionKeys = [
  "identity.user.view",
  "identity.user.create",
  "identity.user.update",
  "identity.user.suspend",
  "identity.user.delete",
  "identity.role.view",
  "identity.role.create",
  "identity.role.update",
  "identity.role.suspend",
  "identity.role.delete",
  "identity.permission.view",
  "identity.permission.create",
  "identity.permission.update",
  "identity.permission.suspend",
  "identity.permission.delete",
  "identity.user-role.view",
  "identity.user-role.assign",
  "identity.user-role.update",
  "identity.user-role.remove",
  "identity.role-permission.view",
  "identity.role-permission.assign",
  "identity.role-permission.update",
  "identity.role-permission.remove",
  "platform.audit.view",
  "b2b.requirement.view",
  "b2b.requirement.create",
  "b2b.requirement.update",
  "b2b.requirement.close",
  "b2b.requirement.moderate",
  "b2b.supplier.view",
  "b2b.supplier-contact.create",
  "b2b.search-alert.view",
  "b2b.search-alert.create",
  "b2b.search-alert.update",
  "b2b.search-alert.delete",
  "b2b.product-category.view",
  "b2b.product-category.create",
  "b2b.product-category.update",
  "b2b.product-category.suspend",
  "b2b.product-category.delete",
  "b2b.product-subcategory.view",
  "b2b.product-subcategory.create",
  "b2b.product-subcategory.update",
  "b2b.product-subcategory.suspend",
  "b2b.product-subcategory.delete",
  "b2b.product.view",
  "b2b.product.create",
  "b2b.product.update",
  "b2b.product.suspend",
  "b2b.product.delete",
  "b2b.directory.view",
  "b2b.directory.create",
  "b2b.directory.update",
  "b2b.directory.publish",
  "b2b.verification.view",
  "b2b.verification.submit",
  "b2b.verification.review",
  "b2b.verification.decide"
] as const;

export async function seedPermissionModule(database: Kysely<TradesDatabase>) {
  for (const key of permissionKeys) {
    const label = key
      .split(".")
      .map((part) => part.replaceAll("-", " "))
      .join(" · ");
    await database
      .insertInto("permissions")
      .values({
        description: `Allows ${label.toLowerCase()} in Tirupur Connect.`,
        is_protected: true,
        key,
        label,
        status: "active",
        uuid: stable(key)
      })
      .onDuplicateKeyUpdate({
        description: `Allows ${label.toLowerCase()} in Tirupur Connect.`,
        is_protected: true,
        label,
        status: "active"
      })
      .execute();
  }
}

function stable(value: string) {
  return createHash("sha256").update(value).digest("hex").slice(0, 8);
}
