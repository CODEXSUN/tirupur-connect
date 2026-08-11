export type AuditLogInput = {
  action: string;
  actorEmail: string;
  moduleKey: string;
  recordId?: number | string | null;
  recordLabel?: string;
  recordUuid?: string | null;
};
export type AuditLogRecord = {
  id: number;
  uuid: string;
  action: string;
  actorEmail: string;
  moduleKey: string;
  recordId: string;
  recordLabel: string;
  recordUuid: string;
  createdAt: string;
};
