import { useState, type FormEvent } from "react";
import { ArrowRightIcon, BellRingIcon } from "lucide-react";
import { searchAlertSchema } from "./search-alert.schema";
import type { SearchAlertSave } from "./search-alert.types";
export function SearchAlertForm({
  busy,
  error,
  onCancel,
  onSave
}: {
  busy: boolean;
  error: string | null;
  onCancel: () => void;
  onSave: (input: SearchAlertSave) => void;
}) {
  const [value, setValue] = useState<SearchAlertSave>({
    frequency: "instant",
    market: "",
    name: "",
    product: ""
  });
  const [validation, setValidation] = useState<string | null>(null);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = searchAlertSchema.safeParse(value);
    if (!parsed.success) {
      setValidation(parsed.error.issues[0]?.message ?? "Review required fields.");
      return;
    }
    onSave(parsed.data);
  }
  return (
    <form onSubmit={submit}>
      <div className="tc-alert-form-icon">
        <BellRingIcon />
        <div>
          <strong>Never miss the right opportunity</strong>
          <small>Matching runs from the persisted alert through the durable scan queue.</small>
        </div>
      </div>
      {(validation || error) && (
        <p className="tc-form-error" role="alert">
          {validation || error}
        </p>
      )}
      <label>
        Alert name *
        <input
          onChange={(event) => setValue((current) => ({ ...current, name: event.target.value }))}
          value={value.name}
        />
      </label>
      <label>
        Product or capability *
        <input
          onChange={(event) => setValue((current) => ({ ...current, product: event.target.value }))}
          value={value.product}
        />
      </label>
      <label>
        Preferred market *
        <input
          onChange={(event) => setValue((current) => ({ ...current, market: event.target.value }))}
          value={value.market}
        />
      </label>
      <label>
        Frequency *
        <select
          onChange={(event) =>
            setValue((current) => ({
              ...current,
              frequency: event.target.value as SearchAlertSave["frequency"]
            }))
          }
          value={value.frequency}
        >
          <option value="instant">Instant</option>
          <option value="daily">Daily digest</option>
          <option value="weekly">Weekly</option>
        </select>
      </label>
      <footer>
        <button disabled={busy} onClick={onCancel} type="button">
          Cancel
        </button>
        <button disabled={busy} type="submit">
          {busy ? "Saving…" : "Create alert"} <ArrowRightIcon />
        </button>
      </footer>
    </form>
  );
}
