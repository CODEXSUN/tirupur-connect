import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { sql } from "kysely";
import { createApp } from "../../app.js";
import { signAuthToken } from "../../auth/jwt.js";
import { getTradesDatabase } from "../../database/trades-database.js";
import { AuditLogRepository } from "./audit-log.repository.js";

const app = await createApp();
const database = getTradesDatabase();
const recordUuid = randomUUID();
try {
  const admin = await database
    .selectFrom("users")
    .select(["uuid", "email"])
    .where("role", "=", "admin")
    .where("status", "=", "active")
    .executeTakeFirstOrThrow();
  await new AuditLogRepository(database).append({
    action: "e2e",
    actorEmail: admin.email,
    moduleKey: "platform.audit-log",
    recordLabel: "Audit E2E",
    recordUuid
  });
  const token = signAuthToken({
    email: admin.email,
    name: "Administrator",
    role: "admin",
    userId: admin.uuid
  });
  const response = await app.inject({
    method: "GET",
    url: "/admin/audit-log",
    headers: { authorization: `Bearer ${token}` }
  });
  assert.equal(response.statusCode, 200);
  assert.ok(
    response.json().data.some((record: { recordUuid: string }) => record.recordUuid === recordUuid)
  );
  console.info("Audit Log E2E passed: persisted append and permission-protected route read.");
} finally {
  await sql`DELETE FROM platform_audit_log WHERE record_uuid=${recordUuid}`.execute(database);
  await app.close();
}
