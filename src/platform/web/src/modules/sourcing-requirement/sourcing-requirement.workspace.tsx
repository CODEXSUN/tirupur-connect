import { useState } from "react";
import { ArrowRightIcon, CheckCircle2Icon, ChevronLeftIcon, PlusIcon } from "lucide-react";
import { SourcingRequirementForm } from "./sourcing-requirement.form";
import {
  useCreateSourcingRequirement,
  useSourcingRequirements
} from "./sourcing-requirement.hooks";
import { SourcingRequirementList } from "./sourcing-requirement.list";
import type { SourcingRequirementRecord } from "./sourcing-requirement.types";

export function SourcingRequirementWorkspace() {
  const query = useSourcingRequirements();
  const create = useCreateSourcingRequirement();
  const [mode, setMode] = useState<"list" | "create">("list");
  const [selected, setSelected] = useState<SourcingRequirementRecord | null>(null);
  if (mode === "create")
    return (
      <section className="tc-stack tc-contact-upsert-page">
        <button className="tc-back-button" onClick={() => setMode("list")} type="button">
          <ChevronLeftIcon /> Back to requirements
        </button>
        <header className="tc-section-heading">
          <span>Buyer requirements</span>
          <h2>Post a sourcing requirement</h2>
          <p>
            Persist a clear buying brief and notify matched suppliers through the module-owned
            queue.
          </p>
        </header>
        <SourcingRequirementForm
          busy={create.isPending}
          error={create.error instanceof Error ? create.error.message : null}
          onCancel={() => setMode("list")}
          onSave={(input) => create.mutate(input, { onSuccess: () => setMode("list") })}
        />
      </section>
    );
  if (selected)
    return (
      <section className="tc-stack tc-requirement-detail">
        <button className="tc-back-button" onClick={() => setSelected(null)} type="button">
          <ChevronLeftIcon /> Back to requirements
        </button>
        <header>
          <div>
            <span className="tc-live">{selected.status} verified opportunity</span>
            <h2>{selected.title}</h2>
            <p>{selected.buyerEmail}</p>
          </div>
          <strong>{selected.quantity.toLocaleString()} units</strong>
        </header>
        <div className="tc-requirement-detail-layout">
          <main>
            <section>
              <span>Requirement overview</span>
              <h3>{selected.category}</h3>
              <p>{selected.description}</p>
              <div className="tc-company-capabilities">
                <div>
                  <CheckCircle2Icon />
                  <strong>{selected.destination}</strong>
                  <small>Delivery destination</small>
                </div>
                <div>
                  <CheckCircle2Icon />
                  <strong>{selected.targetDate}</strong>
                  <small>Required delivery date</small>
                </div>
              </div>
            </section>
          </main>
          <aside>
            <section>
              <span>Supplier matching</span>
              <p>This requirement is queued for capability and capacity matching.</p>
              <button
                className="tc-primary"
                onClick={() => window.location.assign("/app/connect/suppliers")}
                type="button"
              >
                Find matching suppliers <ArrowRightIcon />
              </button>
            </section>
          </aside>
        </div>
      </section>
    );
  return (
    <section className="tc-stack">
      <div className="tc-heading-row">
        <header className="tc-section-heading">
          <span>Buyer requirements</span>
          <h2>Live sourcing opportunities</h2>
          <p>Persisted buyer briefs and queue-backed supplier matching.</p>
        </header>
        <button className="tc-primary" onClick={() => setMode("create")} type="button">
          <PlusIcon /> Post requirement
        </button>
      </div>
      {query.isLoading ? (
        <div className="tc-empty">
          <p>Loading requirements…</p>
        </div>
      ) : query.error ? (
        <div className="tc-empty">
          <h3>Unable to load requirements</h3>
          <p>{query.error instanceof Error ? query.error.message : "Try again."}</p>
          <button className="tc-primary" onClick={() => void query.refetch()} type="button">
            Retry
          </button>
        </div>
      ) : (
        <SourcingRequirementList items={query.data ?? []} onView={setSelected} />
      )}
    </section>
  );
}
