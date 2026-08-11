import type { VerificationApplicationRecord } from "./business-verification.types";
export function BusinessVerificationList({
  records
}: {
  records: VerificationApplicationRecord[];
}) {
  return (
    <div className="space-y-3">
      {records.length === 0 ? (
        <div className="rounded-3xl border border-dashed p-10 text-center text-slate-600">
          No verification applications submitted.
        </div>
      ) : (
        records.map((record) => (
          <article
            className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-white p-5"
            key={record.uuid}
          >
            <div>
              <strong>{record.requestedState.replaceAll("_", " ")}</strong>
              <p className="text-sm text-slate-500">{record.evidence.length} evidence records</p>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold">
              {record.status.replaceAll("_", " ")}
            </span>
          </article>
        ))
      )}
    </div>
  );
}
