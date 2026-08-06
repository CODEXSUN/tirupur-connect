import { useState, type FormEvent } from "react";
import { ArrowRightIcon } from "lucide-react";
import { sourcingRequirementSchema } from "./sourcing-requirement.schema";
import type { SourcingRequirementSave } from "./sourcing-requirement.types";

const initial: SourcingRequirementSave = {
  category: "",
  description: "",
  destination: "",
  quantity: 0,
  targetDate: "",
  title: ""
};

export function SourcingRequirementForm({
  busy,
  error,
  onCancel,
  onSave
}: {
  busy: boolean;
  error: string | null;
  onCancel: () => void;
  onSave: (input: SourcingRequirementSave) => void;
}) {
  const [value, setValue] = useState(initial);
  const [validation, setValidation] = useState<string | null>(null);
  function update<K extends keyof SourcingRequirementSave>(
    key: K,
    next: SourcingRequirementSave[K]
  ) {
    setValue((current) => ({ ...current, [key]: next }));
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = sourcingRequirementSchema.safeParse(value);
    if (!parsed.success) {
      setValidation(parsed.error.issues[0]?.message ?? "Review the required fields.");
      return;
    }
    setValidation(null);
    onSave(parsed.data);
  }
  return (
    <form className="tc-contact-upsert tc-requirement-upsert" noValidate onSubmit={submit}>
      <header>
        <span>Buyer requirement</span>
        <h3>What do you need manufactured?</h3>
        <p>
          Share a supplier-ready brief. Matching runs through the durable sourcing queue after save.
        </p>
      </header>
      {(validation || error) && (
        <p className="tc-form-error" role="alert">
          {validation || error}
        </p>
      )}
      <div className="tc-contact-fields">
        <label className="tc-contact-wide">
          Requirement title *
          <input
            onChange={(event) => update("title", event.target.value)}
            placeholder="e.g. 240 GSM oversized organic cotton T-shirts"
            value={value.title}
          />
        </label>
        <label>
          Product category *
          <input
            onChange={(event) => update("category", event.target.value)}
            placeholder="e.g. T-Shirts & Polos"
            value={value.category}
          />
        </label>
        <label>
          Quantity *
          <input
            min="1"
            onChange={(event) => update("quantity", Number(event.target.value))}
            placeholder="e.g. 18000"
            type="number"
            value={value.quantity || ""}
          />
        </label>
        <label>
          Required delivery date *
          <input
            onChange={(event) => update("targetDate", event.target.value)}
            type="date"
            value={value.targetDate}
          />
        </label>
        <label>
          Delivery destination *
          <input
            onChange={(event) => update("destination", event.target.value)}
            placeholder="City and country"
            value={value.destination}
          />
        </label>
        <label className="tc-contact-wide">
          Product specifications *
          <textarea
            onChange={(event) => update("description", event.target.value)}
            placeholder="Fabric, GSM, construction, colours, sizes, compliance, target price and packaging"
            rows={6}
            value={value.description}
          />
        </label>
      </div>
      <footer>
        <button className="tc-secondary" disabled={busy} onClick={onCancel} type="button">
          Cancel
        </button>
        <button className="tc-primary" disabled={busy} type="submit">
          {busy ? "Saving…" : "Save requirement"} <ArrowRightIcon />
        </button>
      </footer>
    </form>
  );
}
