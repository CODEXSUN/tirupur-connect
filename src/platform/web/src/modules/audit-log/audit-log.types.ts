export type AuditLogRecord = {
  id: number;
  uuid: string;
  actorEmail: string;
  moduleKey: string;
  action: string;
  recordId: string;
  recordUuid: string;
  recordLabel: string;
  createdAt: string;
};
export const auditLogFrontendExemptions = {
  form: "Audit records are immutable and have no upsert form.",
  schema: "The protected API response contract owns validation."
} as const;
