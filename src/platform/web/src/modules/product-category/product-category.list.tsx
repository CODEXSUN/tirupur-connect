import {
  ArrowRightIcon,
  CircleOffIcon,
  EllipsisVerticalIcon,
  PencilIcon,
  Trash2Icon
} from "lucide-react";
import type { ProductCategory } from "./product-category.types";

export function ProductCategoryList({
  items,
  onOpen,
  onEdit,
  onSuspend,
  onDelete
}: {
  items: ProductCategory[];
  onOpen(item: ProductCategory): void;
  onEdit(item: ProductCategory): void;
  onSuspend(item: ProductCategory): void;
  onDelete(item: ProductCategory): void;
}) {
  return (
    <div className="tc-category-grid">
      {items.map((item) => (
        <article
          className={`tc-category tc-category-manage${item.status === "suspended" ? " is-suspended" : ""}`}
          key={item.uuid}
        >
          <button className="tc-category-open" onClick={() => onOpen(item)} type="button">
            <span className="tc-category-image">
              <img alt={`${item.name} category`} src={item.imagePath} />
            </span>
            <div>
              <h3>
                {item.name}
                {item.status === "suspended" ? (
                  <span className="tc-category-status">Suspended</span>
                ) : null}
              </h3>
              <p>{item.description}</p>
              <small>Open subcategories</small>
            </div>
            <ArrowRightIcon />
          </button>
          <details className="tc-category-menu">
            <summary aria-label={`Actions for ${item.name}`}>
              <EllipsisVerticalIcon />
            </summary>
            <div>
              <button onClick={() => onEdit(item)} type="button">
                <PencilIcon /> Edit category
              </button>
              <button onClick={() => onSuspend(item)} type="button">
                <CircleOffIcon /> {item.status === "active" ? "Suspend" : "Reactivate"}
              </button>
              <button className="danger" onClick={() => onDelete(item)} type="button">
                <Trash2Icon /> Force delete
              </button>
            </div>
          </details>
        </article>
      ))}
    </div>
  );
}
