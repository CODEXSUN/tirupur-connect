export const businessVerificationSyncPolicy = {
  conflict: "reviewer-decision-wins",
  direction: "server-to-client",
  scope: "organization-membership"
} as const;
