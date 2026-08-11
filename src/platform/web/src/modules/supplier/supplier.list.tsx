import { ArrowRightIcon, BadgeCheckIcon } from "lucide-react";
import type { SupplierRecord } from "./supplier.types";
export function SupplierList({
  items,
  onView
}: {
  items: SupplierRecord[];
  onView: (supplier: SupplierRecord) => void;
}) {
  if (items.length === 0)
    return (
      <div className="tc-empty tc-supplier-empty">
        <h3>No suppliers match these filters</h3>
        <p>Try another capability, market or broader search term.</p>
      </div>
    );
  return (
    <div className="tc-supplier-grid">
      {items.map((supplier) => (
        <article className="tc-supplier" key={supplier.uuid}>
          <div className="tc-supplier-top">
            <span className="tc-avatar">
              {supplier.name
                .split(" ")
                .map((part) => part[0])
                .join("")}
            </span>
            <span className="tc-verified">
              <BadgeCheckIcon size={14} /> {supplier.verificationState.replaceAll("_", " ")}
            </span>
          </div>
          <h3>{supplier.name}</h3>
          <p>{supplier.specialty}</p>
          <div className="tc-supplier-capabilities">
            {supplier.capabilities.slice(0, 2).map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <dl>
            <div>
              <dt>Exports to</dt>
              <dd>{supplier.market}</dd>
            </div>
            <div>
              <dt>Capacity</dt>
              <dd>{supplier.capacity}</dd>
            </div>
            <div>
              <dt>Established</dt>
              <dd>{supplier.since}</dd>
            </div>
          </dl>
          <button className="tc-secondary" onClick={() => onView(supplier)} type="button">
            View company <ArrowRightIcon size={15} />
          </button>
        </article>
      ))}
    </div>
  );
}
