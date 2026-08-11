import type { BusinessDirectoryRecord } from "./business-directory.types";

export function BusinessDirectoryList({
  records,
  onEdit,
  onPublish
}: {
  records: BusinessDirectoryRecord[];
  onEdit(record: BusinessDirectoryRecord): void;
  onPublish(uuid: string): void;
}) {
  if (records.length === 0)
    return (
      <div className="rounded-3xl border border-dashed p-12 text-center">
        <h3 className="text-xl font-semibold">Create your business profile</h3>
        <p className="mt-2 text-slate-600">
          The directory publishes only profiles that an owner submits.
        </p>
      </div>
    );
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {records.map((record) => (
        <article
          className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
          key={record.uuid}
        >
          <div className="flex justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-sky-600">
                {record.kind}
              </span>
              <h3 className="mt-2 text-xl font-semibold">{record.publicName}</h3>
              <p className="text-sm text-slate-500">
                {record.city}, {record.country}
              </p>
            </div>
            <span className="h-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold">
              {record.verificationState.replaceAll("_", " ")}
            </span>
          </div>
          <p className="mt-4 line-clamp-2 text-sm text-slate-600">{record.description}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {record.capabilities.map((item) => (
              <span className="rounded-full bg-sky-50 px-3 py-1 text-xs text-sky-800" key={item}>
                {item}
              </span>
            ))}
          </div>
          <div className="mt-6 flex justify-end gap-3">
            <button
              className="rounded-xl border px-4 py-2"
              onClick={() => onEdit(record)}
              type="button"
            >
              Edit
            </button>
            {record.status === "draft" ? (
              <button
                className="rounded-xl bg-slate-950 px-4 py-2 text-white"
                onClick={() => onPublish(record.uuid)}
                type="button"
              >
                Publish
              </button>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}
