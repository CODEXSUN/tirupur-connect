import { getTradesDatabase } from "./trades-database.js";
import { AuditLogRepository } from "../modules/audit-log/index.js";

export async function recordAuditEvent(input: {
  action: string;
  actorEmail: string;
  moduleKey: string;
  recordId?: number | string | null;
  recordLabel?: string;
  recordUuid?: string | null;
}) {
  await new AuditLogRepository(getTradesDatabase()).append(input);
}
