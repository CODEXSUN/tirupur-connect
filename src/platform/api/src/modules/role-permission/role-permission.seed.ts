import { createHash } from "node:crypto";
import { sql, type Kysely } from "kysely";
import type { TradesDatabase } from "../../database/schema.js";

export async function seedRolePermissionModule(database: Kysely<TradesDatabase>) {
  await sql`DELETE rp FROM role_permissions rp
    INNER JOIN roles r ON r.id=rp.role_id
    WHERE r.\`key\` IN ('super-admin','super_admin','superadmin')`.execute(database);
  await sql`DELETE FROM roles
    WHERE \`key\` IN ('super-admin','super_admin','superadmin')
      AND NOT EXISTS (SELECT 1 FROM user_roles WHERE role_id=roles.id)
      AND NOT EXISTS (SELECT 1 FROM role_permissions WHERE role_id=roles.id)`.execute(database);

  const admin = await database
    .selectFrom("roles")
    .select("id")
    .where("key", "=", "admin")
    .where("status", "=", "active")
    .executeTakeFirst();
  if (!admin) return;
  const permissions = await database.selectFrom("permissions").select("id").execute();
  for (const permission of permissions) {
    await sql`INSERT INTO role_permissions (uuid,role_id,permission_id,status,is_protected)
      VALUES (${stable(`role-permission:${admin.id}:${permission.id}`)},${admin.id},${permission.id},'active',TRUE)
      ON DUPLICATE KEY UPDATE status='active',is_protected=TRUE`.execute(database);
  }

  const b2bDefaults: Record<string, string[]> = {
    auditor: [
      "b2b.requirement.view",
      "b2b.supplier.view",
      "b2b.product-category.view",
      "b2b.directory.view",
      "b2b.verification.view"
    ],
    manager: businessPermissions(),
    staff: businessPermissions().filter((key) => key !== "b2b.requirement.moderate"),
    user: [
      "b2b.requirement.view",
      "b2b.requirement.create",
      "b2b.supplier.view",
      "b2b.supplier-contact.create",
      "b2b.product-category.view",
      "b2b.directory.view",
      "b2b.directory.create",
      "b2b.directory.update",
      "b2b.directory.publish",
      "b2b.verification.view",
      "b2b.verification.submit"
    ]
  };
  for (const [roleKey, permissionKeys] of Object.entries(b2bDefaults)) {
    const role = await database
      .selectFrom("roles")
      .select("id")
      .where("key", "=", roleKey)
      .where("status", "=", "active")
      .executeTakeFirst();
    if (!role) continue;
    const rolePermissions = await database
      .selectFrom("permissions")
      .select("id")
      .where("key", "in", permissionKeys)
      .execute();
    for (const permission of rolePermissions) {
      await sql`INSERT INTO role_permissions (uuid,role_id,permission_id,status,is_protected)
        VALUES (${stable(`role-permission:${role.id}:${permission.id}`)},${role.id},${permission.id},'active',TRUE)
        ON DUPLICATE KEY UPDATE status='active',is_protected=TRUE`.execute(database);
    }
  }
}

function businessPermissions() {
  return [
    ...["view", "create", "update", "close", "moderate"].map(
      (action) => `b2b.requirement.${action}`
    ),
    "b2b.supplier.view",
    "b2b.supplier-contact.create",
    ...["view", "create", "update", "delete"].map((action) => `b2b.search-alert.${action}`),
    ...["view", "create", "update", "suspend", "delete"].map(
      (action) => `b2b.product-category.${action}`
    ),
    ...["view", "create", "update", "suspend", "delete"].map(
      (action) => `b2b.product-subcategory.${action}`
    ),
    ...["view", "create", "update", "suspend", "delete"].map((action) => `b2b.product.${action}`),
    ...["view", "create", "update", "publish"].map((action) => `b2b.directory.${action}`),
    ...["view", "submit", "review", "decide"].map((action) => `b2b.verification.${action}`)
  ];
}

function stable(value: string) {
  return createHash("sha256").update(value).digest("hex").slice(0, 8);
}
