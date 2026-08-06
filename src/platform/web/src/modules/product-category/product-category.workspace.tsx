import { useState } from "react";
import { PlusIcon } from "lucide-react";
import { ProductCategoryForm } from "./product-category.form";
import {
  useCreateProductCategory,
  useDeleteProductCategory,
  useProductCategories,
  useSetProductCategoryStatus,
  useUpdateProductCategory
} from "./product-category.hooks";
import { ProductCategoryList } from "./product-category.list";
import type { ProductCategory } from "./product-category.types";
export function ProductCategoryWorkspace() {
  const query = useProductCategories();
  const create = useCreateProductCategory();
  const update = useUpdateProductCategory();
  const status = useSetProductCategoryStatus();
  const remove = useDeleteProductCategory();
  const [editing, setEditing] = useState<ProductCategory | null | undefined>(undefined);
  if (editing !== undefined)
    return (
      <section className="tc-stack tc-centered-workspace">
        <button className="tc-back-button" onClick={() => setEditing(undefined)} type="button">
          ← Back to categories
        </button>
        <header className="tc-section-heading">
          <span>Product discovery</span>
          <h1>{editing ? "Edit category" : "Create a new category"}</h1>
          <p>Maintain this marketplace category in its owned catalog record.</p>
        </header>
        <ProductCategoryForm
          busy={create.isPending || update.isPending}
          {...(editing ? { initial: editing } : {})}
          onCancel={() => setEditing(undefined)}
          onSave={(input) =>
            editing
              ? update.mutate(
                  { uuid: editing.uuid, input },
                  { onSuccess: () => setEditing(undefined) }
                )
              : create.mutate(input, { onSuccess: () => setEditing(undefined) })
          }
        />
      </section>
    );
  return (
    <section className="tc-stack">
      <header className="tc-section-heading tc-section-heading-action">
        <div>
          <span>Product discovery</span>
          <h1>Knitted garment categories</h1>
          <p>Explore Tirupur's manufacturing capability across apparel, fabrics and processes.</p>
        </div>
        <button className="tc-primary" onClick={() => setEditing(null)} type="button">
          <PlusIcon /> Add category
        </button>
      </header>
      {query.isLoading ? (
        <p>Loading categories…</p>
      ) : query.error ? (
        <button onClick={() => void query.refetch()} type="button">
          Retry loading categories
        </button>
      ) : (
        <ProductCategoryList
          items={query.data ?? []}
          onOpen={(item) => window.location.assign(`/app/connect/categories?category=${item.uuid}`)}
          onEdit={setEditing}
          onSuspend={(item) =>
            status.mutate({
              uuid: item.uuid,
              status: item.status === "active" ? "suspended" : "active"
            })
          }
          onDelete={(item) => remove.mutate(item.uuid)}
        />
      )}
    </section>
  );
}
