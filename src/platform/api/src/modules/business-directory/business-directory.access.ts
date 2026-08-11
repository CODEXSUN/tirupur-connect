import { sql, type Kysely } from "kysely";
import type { TradesDatabase } from "../../database/schema.js";
import type { BusinessDirectoryRecord, MembershipRole } from "./business-directory.types.js";

export class BusinessDirectoryAccess {
  constructor(private readonly database: Kysely<TradesDatabase>) {}

  async membership(businessUuid: string, actorEmail: string) {
    const result = await sql<{
      businessId: number;
      role: MembershipRole;
    }>`SELECT b.id AS businessId,m.role
      FROM b2b_businesses b INNER JOIN b2b_business_memberships m ON m.business_id=b.id
      WHERE b.uuid=${businessUuid} AND m.user_email=${actorEmail} AND m.status='active' LIMIT 1`.execute(
      this.database
    );
    return result.rows[0] ?? null;
  }

  async setVerificationState(
    businessId: number,
    state: BusinessDirectoryRecord["verificationState"]
  ) {
    await sql`UPDATE b2b_businesses SET verification_state=${state} WHERE id=${businessId}`.execute(
      this.database
    );
  }

  async publishedSupplier(businessUuid: string) {
    const result = await sql<{ uuid: string }>`SELECT uuid FROM b2b_businesses
      WHERE uuid=${businessUuid} AND status='published' AND kind IN ('supplier','both') LIMIT 1`.execute(
      this.database
    );
    return result.rows[0] ?? null;
  }
}
