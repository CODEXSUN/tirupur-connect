import { useState } from "react";
import { CheckCircle2Icon, ChevronLeftIcon } from "lucide-react";
import { SupplierContactRequestForm } from "./supplier-contact-request.form";
import { useCreateSupplierContactRequest } from "./supplier-contact-request.hooks";
import type { SupplierContactKind } from "./supplier-contact-request.types";
export function SupplierContactRequestWorkspace({
  kind,
  onBack,
  supplier
}: {
  kind: SupplierContactKind;
  onBack: () => void;
  supplier: { capabilities: string[]; name: string; uuid: string };
}) {
  const create = useCreateSupplierContactRequest();
  const [complete, setComplete] = useState(false);
  const enquiry = kind === "enquiry";
  if (complete)
    return (
      <section className="tc-stack tc-contact-upsert-page">
        <button className="tc-back-button" onClick={onBack} type="button">
          <ChevronLeftIcon /> Back to company profile
        </button>
        <div className="tc-contact-success">
          <span>
            <CheckCircle2Icon />
          </span>
          <h2>{enquiry ? "Enquiry sent successfully" : "Callback requested"}</h2>
          <p>{supplier.name} received the request through the durable contact queue.</p>
          <small>Updates and replies will appear in your business workspace.</small>
          <button className="tc-primary" onClick={onBack} type="button">
            Return to company
          </button>
        </div>
      </section>
    );
  return (
    <section className="tc-stack tc-contact-upsert-page">
      <button className="tc-back-button" onClick={onBack} type="button">
        <ChevronLeftIcon /> Back to company profile
      </button>
      <header className="tc-section-heading">
        <span>{enquiry ? "Buyer enquiry" : "Callback request"}</span>
        <h2>{enquiry ? `Send an enquiry to ${supplier.name}` : `Talk with ${supplier.name}`}</h2>
        <p>
          {enquiry
            ? "Share the product, volume and delivery context needed for a useful response."
            : "Choose a convenient time for the published manufacturer to call."}
        </p>
      </header>
      <SupplierContactRequestForm
        busy={create.isPending}
        error={create.error instanceof Error ? create.error.message : null}
        kind={kind}
        onCancel={onBack}
        onSave={(input) => create.mutate(input, { onSuccess: () => setComplete(true) })}
        supplier={supplier}
      />
    </section>
  );
}
