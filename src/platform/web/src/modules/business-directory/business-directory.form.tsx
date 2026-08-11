import { useState } from "react";
import { businessDirectorySchema } from "./business-directory.schema";
import type { BusinessDirectoryInput, BusinessDirectoryRecord } from "./business-directory.types";

const empty: BusinessDirectoryInput = {
  legalName: "",
  publicName: "",
  kind: "supplier",
  description: "",
  city: "Tirupur",
  country: "India",
  website: "",
  capabilities: [],
  markets: []
};

export function BusinessDirectoryForm({
  initial,
  onCancel,
  onSubmit,
  busy
}: {
  initial?: BusinessDirectoryRecord;
  onCancel(): void;
  onSubmit(input: BusinessDirectoryInput): void;
  busy: boolean;
}) {
  const [value, setValue] = useState<BusinessDirectoryInput>(initial ?? empty);
  const [error, setError] = useState("");
  const field = (name: keyof BusinessDirectoryInput, next: string) =>
    setValue((current) => ({ ...current, [name]: next }));
  return (
    <form
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
      onSubmit={(event) => {
        event.preventDefault();
        const result = businessDirectorySchema.safeParse(value);
        if (!result.success) return setError(result.error.issues[0]?.message ?? "Check the form.");
        setError("");
        onSubmit(result.data);
      }}
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Field
          label="Legal name"
          value={value.legalName}
          onChange={(next) => field("legalName", next)}
        />
        <Field
          label="Public name"
          value={value.publicName}
          onChange={(next) => field("publicName", next)}
        />
        <label className="space-y-2 text-sm font-semibold">
          Business type
          <select
            className="w-full rounded-xl border p-3"
            value={value.kind}
            onChange={(event) =>
              setValue({ ...value, kind: event.target.value as BusinessDirectoryInput["kind"] })
            }
          >
            <option value="supplier">Supplier</option>
            <option value="buyer">Buyer</option>
            <option value="both">Buyer and supplier</option>
          </select>
        </label>
        <Field label="Website" value={value.website} onChange={(next) => field("website", next)} />
        <Field label="City" value={value.city} onChange={(next) => field("city", next)} />
        <Field label="Country" value={value.country} onChange={(next) => field("country", next)} />
        <Field
          label="Capabilities (comma separated)"
          value={value.capabilities.join(", ")}
          onChange={(next) => setValue({ ...value, capabilities: split(next) })}
        />
        <Field
          label="Export markets (comma separated)"
          value={value.markets.join(", ")}
          onChange={(next) => setValue({ ...value, markets: split(next) })}
        />
        <label className="space-y-2 text-sm font-semibold md:col-span-2">
          Company description
          <textarea
            className="min-h-28 w-full rounded-xl border p-3"
            value={value.description}
            onChange={(event) => field("description", event.target.value)}
          />
        </label>
      </div>
      {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}
      <div className="mt-5 flex justify-end gap-3">
        <button className="rounded-xl border px-5 py-3" onClick={onCancel} type="button">
          Cancel
        </button>
        <button
          className="rounded-xl bg-sky-600 px-5 py-3 font-semibold text-white"
          disabled={busy}
          type="submit"
        >
          {busy ? "Saving..." : "Save business"}
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  value,
  onChange
}: {
  label: string;
  value: string;
  onChange(value: string): void;
}) {
  return (
    <label className="space-y-2 text-sm font-semibold">
      {label}
      <input
        className="w-full rounded-xl border p-3"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}
function split(value: string) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}
