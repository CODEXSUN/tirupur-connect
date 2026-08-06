import { useState } from "react";
import { PlusIcon } from "lucide-react";
import { SearchAlertForm } from "./search-alert.form";
import {
  useCreateSearchAlert,
  useDeleteSearchAlert,
  useSearchAlerts,
  useSetSearchAlertStatus
} from "./search-alert.hooks";
import { SearchAlertList } from "./search-alert.list";
export function SearchAlertWorkspace() {
  const query = useSearchAlerts();
  const create = useCreateSearchAlert();
  const update = useSetSearchAlertStatus();
  const remove = useDeleteSearchAlert();
  const [formOpen, setFormOpen] = useState(false);
  if (formOpen)
    return (
      <section className="tc-client-stack tc-saved-upsert">
        <button className="tc-back-button" onClick={() => setFormOpen(false)} type="button">
          ← Back to saved & alerts
        </button>
        <header className="tc-client-head">
          <div>
            <span>Search alerts</span>
            <h1>Create a marketplace alert</h1>
            <p>Get notified when persisted marketplace records match your sourcing interests.</p>
          </div>
        </header>
        <SearchAlertForm
          busy={create.isPending}
          error={create.error instanceof Error ? create.error.message : null}
          onCancel={() => setFormOpen(false)}
          onSave={(input) => create.mutate(input, { onSuccess: () => setFormOpen(false) })}
        />
      </section>
    );
  return (
    <section className="tc-search-alert-workspace">
      <div className="tc-saved-section-head">
        <p>
          <strong>{query.data?.length ?? 0}</strong> marketplace alerts
        </p>
        <button onClick={() => setFormOpen(true)} type="button">
          <PlusIcon /> Create alert
        </button>
      </div>
      {query.isLoading ? (
        <div className="tc-empty">
          <p>Loading alerts…</p>
        </div>
      ) : query.error ? (
        <div className="tc-empty">
          <h3>Unable to load alerts</h3>
          <button onClick={() => void query.refetch()} type="button">
            Retry
          </button>
        </div>
      ) : (
        <SearchAlertList
          items={query.data ?? []}
          onDelete={(uuid) => remove.mutate(uuid)}
          onToggle={(item) =>
            update.mutate({
              status: item.status === "active" ? "paused" : "active",
              uuid: item.uuid
            })
          }
        />
      )}
    </section>
  );
}
