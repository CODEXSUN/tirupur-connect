import type { AuditLogRecord } from "./audit-log.types";
export function AuditLogList({ records }: { records: AuditLogRecord[] }) {
  return (
    <div className="overflow-hidden rounded-2xl border bg-white">
      <div className="grid grid-cols-4 bg-slate-50 p-4 text-xs font-bold uppercase tracking-wider text-slate-500">
        <span>Time</span>
        <span>Actor</span>
        <span>Module</span>
        <span>Action</span>
      </div>
      {records.map((record) => (
        <div className="grid grid-cols-4 border-t p-4 text-sm" key={record.uuid}>
          <time>{new Date(record.createdAt).toLocaleString()}</time>
          <span>{record.actorEmail}</span>
          <span>{record.moduleKey}</span>
          <span>
            {record.action} · {record.recordLabel}
          </span>
        </div>
      ))}
    </div>
  );
}
