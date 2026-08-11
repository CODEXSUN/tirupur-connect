import { CircleOffIcon, EllipsisVerticalIcon, PencilIcon, Trash2Icon } from "lucide-react";
import type { Product } from "./product.types";
export function ProductList({
  items,
  onEdit,
  onSuspend,
  onDelete
}: {
  items: Product[];
  onEdit(i: Product): void;
  onSuspend(i: Product): void;
  onDelete(i: Product): void;
}) {
  if (!items.length)
    return (
      <div className="tc-empty">
        <h3>No products yet</h3>
        <p>Add the first sellable product with an indicative price range.</p>
      </div>
    );
  return (
    <div className="tc-product-grid">
      {items.map((i) => (
        <article
          className={`tc-product-card${i.status === "suspended" ? " is-suspended" : ""}`}
          key={i.uuid}
        >
          <img alt={i.name} src={i.imagePath} />
          <span>Product</span>
          <h3>{i.name}</h3>
          <p>{i.description}</p>
          <dl>
            <div>
              <dt>Price range</dt>
              <dd>
                {i.currency} {i.minimumPrice.toLocaleString()}–{i.maximumPrice.toLocaleString()}
              </dd>
            </div>
            <div>
              <dt>Minimum order</dt>
              <dd>
                {i.minimumOrderQuantity.toLocaleString()} {i.unit}
              </dd>
            </div>
          </dl>
          <footer>
            <button className="tc-secondary" onClick={() => onEdit(i)} type="button">
              Edit product
            </button>
            <details className="tc-subcategory-menu">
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
          </footer>
        </article>
      ))}
    </div>
  );
}
