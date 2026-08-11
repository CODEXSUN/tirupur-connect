import { useState } from "react";
import { BusinessDirectoryForm } from "./business-directory.form";
import { useBusinessDirectoryMutations, useOwnedBusinesses } from "./business-directory.hooks";
import { BusinessDirectoryList } from "./business-directory.list";
import type { BusinessDirectoryRecord } from "./business-directory.types";

export function BusinessDirectoryWorkspace() {
  const query = useOwnedBusinesses();
  const mutations = useBusinessDirectoryMutations();
  const [editing, setEditing] = useState<BusinessDirectoryRecord | "new" | null>(null);
  if (editing)
    return (
      <BusinessDirectoryForm
        {...(editing === "new" ? {} : { initial: editing })}
        busy={mutations.create.isPending || mutations.update.isPending}
        onCancel={() => setEditing(null)}
        onSubmit={(input) =>
          editing === "new"
            ? mutations.create.mutate(input, { onSuccess: () => setEditing(null) })
            : mutations.update.mutate(
                { uuid: editing.uuid, input },
                { onSuccess: () => setEditing(null) }
              )
        }
      />
    );
  return (
    <section className="space-y-6">
      <header className="flex items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-sky-600">
            Business Directory
          </span>
          <h1 className="mt-2 text-3xl font-semibold">Your company presence</h1>
          <p className="mt-2 text-slate-600">
            Manage business facts, capabilities, markets, and publication.
          </p>
        </div>
        <button
          className="rounded-xl bg-sky-600 px-5 py-3 font-semibold text-white"
          onClick={() => setEditing("new")}
          type="button"
        >
          Add business
        </button>
      </header>
      {query.isError ? (
        <p className="text-red-600">{query.error.message}</p>
      ) : (
        <BusinessDirectoryList
          records={query.data ?? []}
          onEdit={setEditing}
          onPublish={(uuid) => mutations.publish.mutate(uuid)}
        />
      )}
    </section>
  );
}
