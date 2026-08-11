export type BusinessKind = "buyer" | "supplier" | "both";
export type BusinessStatus = "draft" | "published" | "suspended";
export type MembershipRole = "owner" | "manager" | "member";

export type BusinessDirectoryInput = {
  capabilities: string[];
  city: string;
  country: string;
  description: string;
  kind: BusinessKind;
  legalName: string;
  markets: string[];
  publicName: string;
  website: string;
};

export type BusinessDirectoryRecord = BusinessDirectoryInput & {
  createdAt: string;
  id: number;
  membershipRole: MembershipRole | null;
  status: BusinessStatus;
  uuid: string;
  verificationState:
    | "unverified"
    | "basic_verified"
    | "business_verified"
    | "capability_verified"
    | "fully_verified";
};

export type BusinessDirectoryEvent = {
  correlationId: string;
  eventName:
    "directory.business.created" | "directory.business.updated" | "directory.business.published";
  occurredAt: string;
  payload: { businessUuid: string; actorEmail: string; status: BusinessStatus };
  sourceModule: "b2b.business-directory";
};
