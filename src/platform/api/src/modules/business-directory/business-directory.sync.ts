export const businessDirectorySyncPolicy = {
  conflict: "server-wins",
  direction: "server-to-client",
  scope: "organization-membership"
} as const;
