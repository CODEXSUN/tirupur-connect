import { BellOffIcon, BellRingIcon, Trash2Icon } from "lucide-react";
import type { SearchAlertRecord } from "./search-alert.types";
export function SearchAlertList({
  items,
  onDelete,
  onToggle
}: {
  items: SearchAlertRecord[];
  onDelete: (uuid: string) => void;
  onToggle: (item: SearchAlertRecord) => void;
}) {
  if (items.length === 0)
    return (
      <div className="tc-empty">
        <BellRingIcon />
        <h3>No search alerts</h3>
        <p>Create an alert to monitor new suppliers and sourcing opportunities.</p>
      </div>
    );
  return (
    <div className="tc-alert-list">
      {items.map((item) => (
        <article key={item.uuid}>
          <span className={item.status === "active" ? "active" : ""}>
            {item.status === "active" ? <BellRingIcon /> : <BellOffIcon />}
          </span>
          <div>
            <h3>{item.name}</h3>
            <p>
              {item.product} · {item.market}
            </p>
            <small>{item.frequency} notifications</small>
          </div>
          <label>
            <input
              checked={item.status === "active"}
              onChange={() => onToggle(item)}
              type="checkbox"
            />
            <i />
          </label>
          <button onClick={() => onDelete(item.uuid)} title="Delete search alert" type="button">
            <Trash2Icon />
          </button>
        </article>
      ))}
    </div>
  );
}
