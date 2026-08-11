import { AuditLogList } from "./audit-log.list";
import { useAuditLog } from "./audit-log.hooks";
export function AuditLogWorkspace() {
  const query = useAuditLog();
  return (
    <section className="space-y-5">
      <div>
        <h2 className="text-2xl font-semibold">Audit log</h2>
        <p className="text-slate-600">Review immutable business and platform action history.</p>
      </div>
      {query.isLoading ? (
        <p>Loading audit records...</p>
      ) : query.isError ? (
        <p className="text-red-600">{query.error.message}</p>
      ) : (
        <AuditLogList records={query.data ?? []} />
      )}
    </section>
  );
}
