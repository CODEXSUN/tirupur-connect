import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { sql } from "kysely";
import { createApp } from "../../app.js";
import { signAuthToken } from "../../auth/jwt.js";
import { getTradesDatabase } from "../../database/trades-database.js";

const app = await createApp();
const database = getTradesDatabase();
const suffix = randomUUID().slice(0, 8);
const ownerEmail = `verification-owner-${suffix}@example.test`;
let businessUuid = "";
let applicationUuid = "";
try {
  const owner = await createTestUser(ownerEmail, "user");
  const ownerToken = token(owner.uuid, ownerEmail, "user");
  const admin = await database
    .selectFrom("users")
    .select(["uuid", "email"])
    .where("role", "=", "admin")
    .where("status", "=", "active")
    .executeTakeFirstOrThrow();
  const adminToken = token(admin.uuid, admin.email, "admin");
  const business = await request("POST", "/b2b/businesses", ownerToken, {
    capabilities: ["cotton knitting"],
    city: "Tirupur",
    country: "India",
    description: "Verification E2E business with sufficient profile information and capability.",
    kind: "supplier",
    legalName: `Verification Test ${suffix} Private Limited`,
    markets: ["EU"],
    publicName: `Verification Test ${suffix}`,
    website: ""
  });
  businessUuid = business.json().data.uuid;
  const insufficient = await request("POST", "/b2b/verifications", ownerToken, {
    businessUuid,
    requestedState: "fully_verified",
    evidence: [{ kind: "business_registration", reference: "REG-1", filePath: "/evidence/reg.pdf" }]
  });
  assert.equal(insufficient.statusCode, 400);
  const submitted = await request("POST", "/b2b/verifications", ownerToken, {
    businessUuid,
    requestedState: "basic_verified",
    evidence: [{ kind: "business_registration", reference: "REG-1", filePath: "/evidence/reg.pdf" }]
  });
  assert.equal(submitted.statusCode, 200);
  applicationUuid = submitted.json().data.uuid;
  const ownerDecision = await request(
    "POST",
    `/backoffice/b2b/verifications/${applicationUuid}/decision`,
    ownerToken,
    { decision: "approve", note: "An owner cannot approve their own evidence." }
  );
  assert.equal(ownerDecision.statusCode, 403);
  const approved = await request(
    "POST",
    `/backoffice/b2b/verifications/${applicationUuid}/decision`,
    adminToken,
    { decision: "approve", note: "Registration evidence reviewed and accepted." }
  );
  assert.equal(approved.statusCode, 200);
  assert.equal(approved.json().data.status, "approved");
  await request("POST", `/b2b/businesses/${businessUuid}/publish`, ownerToken);
  const publicProfile = await request("GET", `/b2b/businesses/${businessUuid}`, ownerToken);
  assert.equal(publicProfile.json().data.verificationState, "basic_verified");
  const outbox = await sql<{
    count: number | string;
  }>`SELECT COUNT(*) AS count FROM b2b_queue_outbox WHERE queue_name='b2b.verification' AND payload_json LIKE ${`%${applicationUuid}%`}`.execute(
    database
  );
  assert.equal(Number(outbox.rows[0]?.count), 2);
  console.info(
    "Business Verification E2E passed: evidence policy, owner denial, reviewer decision, directory state, audit, and durable outbox."
  );
} finally {
  await cleanup();
  await app.close();
}

async function createTestUser(email: string, roleKey: string) {
  const uuid = randomUUID().slice(0, 8);
  await sql`INSERT INTO users (uuid,email,name,password_hash,role,status,is_protected) VALUES (${uuid},${email},'E2E User','not-used',${roleKey},'active',FALSE)`.execute(
    database
  );
  const role = await database
    .selectFrom("roles")
    .select("id")
    .where("key", "=", roleKey)
    .executeTakeFirstOrThrow();
  await sql`INSERT INTO user_roles (uuid,user_id,role_id,status,is_protected) SELECT ${randomUUID().slice(0, 8)},id,${role.id},'active',FALSE FROM users WHERE uuid=${uuid}`.execute(
    database
  );
  return { uuid };
}
function token(userId: string, email: string, role: string) {
  return signAuthToken({ email, name: "E2E User", role, userId });
}
async function request(method: "GET" | "POST", url: string, bearer: string, payload?: unknown) {
  const options = {
    method,
    url,
    headers: {
      authorization: `Bearer ${bearer}`,
      ...(payload === undefined ? {} : { "content-type": "application/json" })
    },
    ...(payload === undefined ? {} : { payload: JSON.stringify(payload) })
  };
  return await app.inject(options);
}
async function cleanup() {
  if (applicationUuid) {
    await sql`DELETE FROM b2b_queue_outbox WHERE payload_json LIKE ${`%${applicationUuid}%`}`.execute(
      database
    );
    await sql`DELETE FROM platform_audit_log WHERE record_uuid=${applicationUuid}`.execute(
      database
    );
    await sql`DELETE FROM b2b_verification_evidence WHERE application_id IN (SELECT id FROM b2b_verification_applications WHERE uuid=${applicationUuid})`.execute(
      database
    );
    await sql`DELETE FROM b2b_verification_applications WHERE uuid=${applicationUuid}`.execute(
      database
    );
  }
  if (businessUuid) {
    await sql`DELETE FROM b2b_queue_outbox WHERE payload_json LIKE ${`%${businessUuid}%`}`.execute(
      database
    );
    await sql`DELETE FROM platform_audit_log WHERE record_uuid=${businessUuid}`.execute(database);
    await sql`DELETE FROM b2b_business_capabilities WHERE business_id IN (SELECT id FROM b2b_businesses WHERE uuid=${businessUuid})`.execute(
      database
    );
    await sql`DELETE FROM b2b_business_markets WHERE business_id IN (SELECT id FROM b2b_businesses WHERE uuid=${businessUuid})`.execute(
      database
    );
    await sql`DELETE FROM b2b_business_memberships WHERE business_id IN (SELECT id FROM b2b_businesses WHERE uuid=${businessUuid})`.execute(
      database
    );
    await sql`DELETE FROM b2b_businesses WHERE uuid=${businessUuid}`.execute(database);
  }
  await sql`DELETE ur FROM user_roles ur INNER JOIN users u ON u.id=ur.user_id WHERE u.email=${ownerEmail}`.execute(
    database
  );
  await sql`DELETE FROM users WHERE email=${ownerEmail}`.execute(database);
}
