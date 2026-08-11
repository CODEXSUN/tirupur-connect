import {
  ArrowRightIcon,
  CircleOffIcon,
  EllipsisVerticalIcon,
  PencilIcon,
  Trash2Icon
} from "lucide-react";
import type { ProductSubcategory } from "./product-subcategory.types";
export function ProductSubcategoryList({
  items,
  onOpen,
  onEdit,
  onSuspend,
  onDelete
}: {
  items: ProductSubcategory[];
  onOpen(i: ProductSubcategory): void;
  onEdit(i: ProductSubcategory): void;
  onSuspend(i: ProductSubcategory): void;
  onDelete(i: ProductSubcategory): void;
}) {
  if (!items.length)
    return (
      <div className="tc-empty">
        <h3>No subcategories yet</h3>
        <p>Add the first product group inside this category.</p>
      </div>
    );
  return (
    <div className="tc-subcategory-grid">
      {items.map((i) => (
        <article
          className={`tc-subcategory-card tc-whole-card-link${i.status === "suspended" ? " is-suspended" : ""}`}
          key={i.uuid}
          onClick={() => onOpen(i)}
          role="link"
          tabIndex={0}
        >
          <div>
            <img
              alt={i.name}
              src={i.imagePath}
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = "/images/categories/tshirts-polos.jpg";
              }}
            />
          </div>
          <span>Subcategory</span>
          <h3>{i.name}</h3>
          <p>{i.description}</p>
          <footer>
            <small>{i.productCount} products</small>
            <span className="tc-card-actions">
              <ArrowRightIcon />
              <details className="tc-subcategory-menu" onClick={(e) => e.stopPropagation()}>
                <summary>
                  <EllipsisVerticalIcon />
                </summary>
                <div>
                  <button onClick={() => onEdit(i)} type="button">
                    <PencilIcon /> Edit
                  </button>
                  <button onClick={() => onSuspend(i)} type="button">
                    <CircleOffIcon /> {i.status === "active" ? "Suspend" : "Reactivate"}
                  </button>
                  <button className="danger" onClick={() => onDelete(i)} type="button">
                    <Trash2Icon /> Force delete
                  </button>
                </div>
              </details>
            </span>
          </footer>
        </article>
      ))}
    </div>
  );
}
