import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { sql } from "kysely";
import { createApp } from "../../app.js";
import { signAuthToken } from "../../auth/jwt.js";
import { getTradesDatabase } from "../../database/trades-database.js";

const app = await createApp();
const database = getTradesDatabase();
const suffix = randomUUID().slice(0, 8);
const ownerEmail = `directory-owner-${suffix}@example.test`;
let businessUuid = "";

try {
  const owner = await createTestUser(ownerEmail);
  const token = signAuthToken({
    email: ownerEmail,
    name: "Directory Owner",
    role: "user",
    userId: owner.uuid
  });
  const input = {
    capabilities: ["organic cotton knitting"],
    city: "Tirupur",
    country: "India",
    description: "A test-owned knitwear business profile with declared manufacturing capability.",
    kind: "supplier",
    legalName: `Directory Test ${suffix} Private Limited`,
    markets: ["EU"],
    publicName: `Directory Test ${suffix}`,
    website: ""
  };
  const created = await request("POST", "/b2b/businesses", token, input);
  assert.equal(created.statusCode, 200);
  businessUuid = created.json().data.uuid;
  assert.equal(created.json().data.verificationState, "unverified");

  const publishedBefore = await request("GET", `/b2b/businesses/${businessUuid}`, token);
  assert.equal(publishedBefore.statusCode, 404);
  const published = await request("POST", `/b2b/businesses/${businessUuid}/publish`, token);
  assert.equal(published.statusCode, 200);
  assert.equal(published.json().data.status, "published");

  const strangerEmail = `directory-stranger-${suffix}@example.test`;
  const stranger = await createTestUser(strangerEmail);
  const strangerToken = signAuthToken({
    email: strangerEmail,
    name: "Directory Stranger",
    role: "user",
    userId: stranger.uuid
  });
  const forbidden = await request(
    "PUT",
    `/b2b/businesses/${businessUuid}`,
    strangerToken,
    input
  );
  assert.equal(forbidden.statusCode, 403);

  const outbox = await sql<{
    count: number | string;
  }>`SELECT COUNT(*) AS count FROM b2b_queue_outbox WHERE queue_name='b2b.directory' AND payload_json LIKE ${`%${businessUuid}%`}`.execute(
    database
  );
  assert.ok(Number(outbox.rows[0]?.count ?? 0) >= 2);
  console.info(
    "Business Directory E2E passed: owner write, public publication, cross-member denial, unverified default, and durable outbox."
  );
} finally {
  await cleanup();
  await app.close();
}

async function createTestUser(email: string) {
  const uuid = randomUUID().slice(0, 8);
  await sql`INSERT INTO users (uuid,email,name,password_hash,role,status,is_protected) VALUES (${uuid},${email},'E2E User','not-used','user','active',FALSE)`.execute(
    database
  );
  const role = await database
    .selectFrom("roles")
    .select("id")
    .where("key", "=", "user")
    .executeTakeFirstOrThrow();
  await sql`INSERT INTO user_roles (uuid,user_id,role_id,status,is_protected) SELECT ${randomUUID().slice(0, 8)},id,${role.id},'active',FALSE FROM users WHERE uuid=${uuid}`.execute(
    database
  );
  return { uuid };
}

async function request(
  method: "GET" | "POST" | "PUT",
  url: string,
  token: string,
  payload?: unknown
) {
  const options = {
    method,
    url,
    headers: {
      authorization: `Bearer ${token}`,
      ...(payload === undefined ? {} : { "content-type": "application/json" })
    },
    ...(payload === undefined ? {} : { payload: JSON.stringify(payload) })
  };
  return await app.inject(options);
}

async function cleanup() {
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
  await sql`DELETE ur FROM user_roles ur INNER JOIN users u ON u.id=ur.user_id WHERE u.email LIKE ${`directory-%-${suffix}@example.test`}`.execute(
    database
  );
  await sql`DELETE FROM users WHERE email LIKE ${`directory-%-${suffix}@example.test`}`.execute(
    database
  );
}
