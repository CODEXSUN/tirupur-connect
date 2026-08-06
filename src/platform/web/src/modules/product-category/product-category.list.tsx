import { EllipsisVerticalIcon } from "lucide-react";
import type { ProductCategory } from "./product-category.types";
export function ProductCategoryList({
  items,
  onOpen,
  onEdit,
  onSuspend,
  onDelete
}: {
  items: ProductCategory[];
  onOpen: (item: ProductCategory) => void;
  onEdit: (item: ProductCategory) => void;
  onSuspend: (item: ProductCategory) => void;
  onDelete: (item: ProductCategory) => void;
}) {
  return (
    <div className="tc-category-list">
      {items.map((item) => (
        <article
          className={item.status === "suspended" ? "suspended" : ""}
          key={item.uuid}
          onClick={() => onOpen(item)}
          role="link"
          tabIndex={0}
        >
          <img alt="" src={item.imagePath} />
          <div>
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <small>{item.status}</small>
          </div>
          <details onClick={(event) => event.stopPropagation()}>
            <summary aria-label={`Actions for ${item.name}`}>
              <EllipsisVerticalIcon />
            </summary>
            <div>
              <button onClick={() => onEdit(item)} type="button">
                Edit
              </button>
              <button onClick={() => onSuspend(item)} type="button">
                {item.status === "active" ? "Suspend" : "Activate"}
              </button>
              <button className="danger" onClick={() => onDelete(item)} type="button">
                Delete
              </button>
            </div>
          </details>
        </article>
      ))}
    </div>
  );
}
