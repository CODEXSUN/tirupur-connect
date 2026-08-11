import { useState } from "react";
import type { BusinessDirectoryRecord } from "../business-directory/business-directory.types";
import { verificationSchema } from "./business-verification.schema";
import type { EvidenceKind, VerificationApplicationInput } from "./business-verification.types";

const kinds: EvidenceKind[] = [
  "business_registration",
  "tax_registration",
  "factory_address",
  "certification",
  "export_record"
];
export function BusinessVerificationForm({
  businesses,
  busy,
  onCancel,
  onSubmit
}: {
  businesses: BusinessDirectoryRecord[];
  busy: boolean;
  onCancel(): void;
  onSubmit(input: VerificationApplicationInput): void;
}) {
  const [businessUuid, setBusinessUuid] = useState(businesses[0]?.uuid ?? "");
  const [requestedState, setRequestedState] =
    useState<VerificationApplicationInput["requestedState"]>("basic_verified");
  const [evidence, setEvidence] = useState<VerificationApplicationInput["evidence"]>([
    { kind: "business_registration", reference: "", filePath: "" }
  ]);
  const [error, setError] = useState("");
  return (
    <form
      className="rounded-3xl border bg-white p-6 shadow-sm"
      onSubmit={(event) => {
        event.preventDefault();
        const result = verificationSchema.safeParse({ businessUuid, requestedState, evidence });
        if (!result.success)
          return setError(result.error.issues[0]?.message ?? "Check the evidence.");
        onSubmit(result.data);
      }}
    >
      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2 text-sm font-semibold">
          Business
          <select
            className="w-full rounded-xl border p-3"
            value={businessUuid}
            onChange={(event) => setBusinessUuid(event.target.value)}
          >
            {businesses.map((item) => (
              <option key={item.uuid} value={item.uuid}>
                {item.publicName}
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-2 text-sm font-semibold">
          Requested state
          <select
            className="w-full rounded-xl border p-3"
            value={requestedState}
            onChange={(event) => setRequestedState(event.target.value as typeof requestedState)}
          >
            <option value="basic_verified">Basic verified</option>
            <option value="business_verified">Business verified</option>
            <option value="capability_verified">Capability verified</option>
            <option value="fully_verified">Fully verified</option>
          </select>
        </label>
      </div>
      <div className="mt-5 space-y-3">
        {evidence.map((item, index) => (
          <div className="grid gap-3 md:grid-cols-3" key={index}>
            <select
              className="rounded-xl border p-3"
              value={item.kind}
              onChange={(event) => change(index, { kind: event.target.value as EvidenceKind })}
            >
              {kinds.map((kind) => (
                <option key={kind} value={kind}>
                  {kind.replaceAll("_", " ")}
                </option>
              ))}
            </select>
            <input
              className="rounded-xl border p-3"
              placeholder="Evidence reference"
              value={item.reference}
              onChange={(event) => change(index, { reference: event.target.value })}
            />
            <input
              className="rounded-xl border p-3"
              placeholder="Stored evidence path"
              value={item.filePath}
              onChange={(event) => change(index, { filePath: event.target.value })}
            />
          </div>
        ))}
      </div>
      <button
        className="mt-3 text-sm font-semibold text-sky-700"
        onClick={() =>
          setEvidence([...evidence, { kind: "certification", reference: "", filePath: "" }])
        }
        type="button"
      >
        + Add evidence
      </button>
      {error ? <p className="mt-3 text-red-600">{error}</p> : null}
      <div className="mt-6 flex justify-end gap-3">
        <button className="rounded-xl border px-5 py-3" onClick={onCancel} type="button">
          Cancel
        </button>
        <button
          className="rounded-xl bg-sky-600 px-5 py-3 font-semibold text-white"
          disabled={busy}
          type="submit"
        >
          Submit for review
        </button>
      </div>
    </form>
  );
  function change(index: number, value: Partial<VerificationApplicationInput["evidence"][number]>) {
    setEvidence(
      evidence.map((item, current) => (current === index ? { ...item, ...value } : item))
    );
  }
}
