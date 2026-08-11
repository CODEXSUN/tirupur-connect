import { apiGet } from "../../shared/api/platform-api";
import type { AuditLogRecord } from "./audit-log.types";
export const listAuditLog = () => apiGet<AuditLogRecord[]>("/admin/audit-log");
