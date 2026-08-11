import { useState, type FormEvent } from "react";
import { ArrowRightIcon } from "lucide-react";
import { supplierContactRequestSchema } from "./supplier-contact-request.schema";
import type {
  SupplierContactKind,
  SupplierContactRequestSave
} from "./supplier-contact-request.types";
export function SupplierContactRequestForm({
  busy,
  error,
  kind,
  onCancel,
  onSave,
  supplier
}: {
  busy: boolean;
  error: string | null;
  kind: SupplierContactKind;
  onCancel: () => void;
  onSave: (input: SupplierContactRequestSave) => void;
  supplier: { capabilities: string[]; name: string; uuid: string };
}) {
  const [value, setValue] = useState<SupplierContactRequestSave>({
    company: "",
    details: "",
    email: "",
    kind,
    name: "",
    phone: "",
    supplierUuid: supplier.uuid
  });
  const [validation, setValidation] = useState<string | null>(null);
  function update(key: keyof SupplierContactRequestSave, next: string) {
    setValue((current) => ({ ...current, [key]: next }));
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = supplierContactRequestSchema.safeParse(value);
    if (!parsed.success) {
      setValidation(parsed.error.issues[0]?.message ?? "Review the required fields.");
      return;
    }
    setValidation(null);
    onSave(parsed.data);
  }
  const enquiry = kind === "enquiry";
  return (
    <form className="tc-contact-upsert" noValidate onSubmit={submit}>
      <div className="tc-contact-company">
        <span className="tc-company-logo">
          {supplier.name
            .split(" ")
            .map((part) => part[0])
            .join("")}
        </span>
        <div>
          <small>Published manufacturer</small>
          <strong>{supplier.name}</strong>
        </div>
      </div>
      {(validation || error) && (
        <p className="tc-form-error" role="alert">
          {validation || error}
        </p>
      )}
      <div className="tc-contact-fields">
        <label>
          Full name *
          <input onChange={(event) => update("name", event.target.value)} value={value.name} />
        </label>
        <label>
          Business email *
          <input
            onChange={(event) => update("email", event.target.value)}
            type="email"
            value={value.email}
          />
        </label>
        <label>
          Company name *
          <input
            onChange={(event) => update("company", event.target.value)}
            value={value.company}
          />
        </label>
        <label>
          Phone number *
          <input onChange={(event) => update("phone", event.target.value)} value={value.phone} />
        </label>
        {enquiry ? (
          <>
            <label>
              Product requirement *
              <select defaultValue="" onChange={(event) => update("product", event.target.value)}>
                <option disabled value="">
                  Select capability
                </option>
                {supplier.capabilities.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label>
              Required quantity *
              <input
                onChange={(event) => update("quantity", event.target.value)}
                value={value.quantity ?? ""}
              />
            </label>
            <label>
              Target delivery date *
              <input
                onChange={(event) => update("deliveryDate", event.target.value)}
                type="date"
                value={value.deliveryDate ?? ""}
              />
            </label>
            <label>
              Target market *
              <input
                onChange={(event) => update("targetMarket", event.target.value)}
                value={value.targetMarket ?? ""}
              />
            </label>
          </>
        ) : (
          <>
            <label>
              Preferred date *
              <input
                onChange={(event) => update("callbackDate", event.target.value)}
                type="date"
                value={value.callbackDate ?? ""}
              />
            </label>
            <label>
              Preferred time *
              <select
                defaultValue=""
                onChange={(event) => update("callbackTime", event.target.value)}
              >
                <option disabled value="">
                  Choose time window
                </option>
                <option>09:00–12:00 IST</option>
                <option>12:00–15:00 IST</option>
                <option>15:00–18:00 IST</option>
              </select>
            </label>
          </>
        )}
        <label className="tc-contact-wide">
          {enquiry ? "Requirement details *" : "Discussion summary *"}
          <textarea
            onChange={(event) => update("details", event.target.value)}
            rows={5}
            value={value.details}
          />
        </label>
      </div>
      <footer>
        <button className="tc-secondary" disabled={busy} onClick={onCancel} type="button">
          Cancel
        </button>
        <button className="tc-primary" disabled={busy} type="submit">
          {busy ? "Submitting…" : enquiry ? "Send enquiry" : "Request callback"} <ArrowRightIcon />
        </button>
      </footer>
    </form>
  );
}
