import { ArrowRightIcon, Clock3Icon } from "lucide-react";
import type { SourcingRequirementRecord } from "./sourcing-requirement.types";

export function SourcingRequirementList({
  items,
  onView
}: {
  items: SourcingRequirementRecord[];
  onView: (item: SourcingRequirementRecord) => void;
}) {
  if (items.length === 0)
    return (
      <div className="tc-empty">
        <h3>No sourcing requirements yet</h3>
        <p>Post the first buyer requirement to start matching with Tirupur manufacturers.</p>
      </div>
    );
  return (
    <div className="tc-requirements">
      {items.map((item) => (
        <article className="tc-requirement" key={item.uuid}>
          <div>
            <span className="tc-live">{item.status} opportunity</span>
            <h3>{item.title}</h3>
            <p>{item.buyerEmail}</p>
          </div>
          <div className="tc-requirement-meta">
            <strong>{item.quantity.toLocaleString()} units</strong>
            <span>
              <Clock3Icon size={14} /> Delivery {item.targetDate}
            </span>
          </div>
          <div className="tc-tags">
            <span>{item.category}</span>
            <span>{item.destination}</span>
          </div>
          <button className="tc-secondary" onClick={() => onView(item)} type="button">
            View requirement <ArrowRightIcon size={14} />
          </button>
        </article>
      ))}
    </div>
  );
}
