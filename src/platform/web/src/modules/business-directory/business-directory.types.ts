export type VerificationState =
  "unverified" | "basic_verified" | "business_verified" | "capability_verified" | "fully_verified";
export type BusinessDirectoryInput = {
  legalName: string;
  publicName: string;
  kind: "buyer" | "supplier" | "both";
  description: string;
  city: string;
  country: string;
  website: string;
  capabilities: string[];
  markets: string[];
};
export type BusinessDirectoryRecord = BusinessDirectoryInput & {
  id: number;
  uuid: string;
  status: "draft" | "published" | "suspended";
  verificationState: VerificationState;
  membershipRole: "owner" | "manager" | "member" | null;
  createdAt: string;
};
