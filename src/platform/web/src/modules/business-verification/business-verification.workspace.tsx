import { useState } from "react";
import { useOwnedBusinesses } from "../business-directory/business-directory.hooks";
import { BusinessVerificationForm } from "./business-verification.form";
import {
  useVerificationMutations,
  useVerificationReviews,
  useVerifications
} from "./business-verification.hooks";
import { BusinessVerificationList } from "./business-verification.list";

export function BusinessVerificationWorkspace() {
  const query = useVerifications();
  const businesses = useOwnedBusinesses();
  const mutations = useVerificationMutations();
  const [form, setForm] = useState(false);
  if (form)
    return (
      <BusinessVerificationForm
        businesses={businesses.data ?? []}
        busy={mutations.submit.isPending}
        onCancel={() => setForm(false)}
        onSubmit={(input) => mutations.submit.mutate(input, { onSuccess: () => setForm(false) })}
      />
    );
  return (
    <section className="space-y-6">
      <header className="flex items-end justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-sky-600">
            Evidence and trust
          </span>
          <h1 className="mt-2 text-3xl font-semibold">Business verification</h1>
          <p className="mt-2 text-slate-600">
            Every state comes from stored evidence and a recorded reviewer decision.
          </p>
        </div>
        <button
          className="rounded-xl bg-sky-600 px-5 py-3 font-semibold text-white"
          onClick={() => setForm(true)}
          type="button"
        >
          Submit evidence
        </button>
      </header>
      <BusinessVerificationList records={query.data ?? []} />
    </section>
  );
}

export function BusinessVerificationReviewWorkspace() {
  const query = useVerificationReviews();
  const mutations = useVerificationMutations();
  return (
    <section className="space-y-5">
      <div>
        <h2 className="text-2xl font-semibold">Business verification</h2>
        <p className="text-slate-600">
          Review evidence before changing a public verification state.
        </p>
      </div>
      {(query.data ?? []).map((record) => (
        <article className="rounded-2xl border bg-white p-5" key={record.uuid}>
          <div className="flex justify-between">
            <div>
              <strong>{record.businessUuid}</strong>
              <p className="text-sm text-slate-500">
                Requests {record.requestedState.replaceAll("_", " ")} · {record.evidence.length}{" "}
                evidence records
              </p>
            </div>
            <span>{record.status}</span>
          </div>
          {record.status === "submitted" ? (
            <div className="mt-4 flex gap-3">
              <button
                className="rounded-xl bg-emerald-600 px-4 py-2 text-white"
                onClick={() =>
                  mutations.decide.mutate({
                    uuid: record.uuid,
                    input: {
                      decision: "approve",
                      note: "Evidence reviewed and accepted by back-office reviewer."
                    }
                  })
                }
                type="button"
              >
                Approve
              </button>
              <button
                className="rounded-xl border border-red-300 px-4 py-2 text-red-700"
                onClick={() =>
                  mutations.decide.mutate({
                    uuid: record.uuid,
                    input: {
                      decision: "reject",
                      note: "Evidence is incomplete or cannot be confirmed."
                    }
                  })
                }
                type="button"
              >
                Reject
              </button>
            </div>
          ) : null}
        </article>
      ))}
    </section>
  );
}
