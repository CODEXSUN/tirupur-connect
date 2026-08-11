import { useState } from "react";
import { ChevronLeftIcon, PlusIcon } from "lucide-react";
import type { ProductCategory } from "../product-category/product-category.types";
import type { ProductSubcategory } from "../product-subcategory/product-subcategory.types";
import { ProductForm } from "./product.form";
import { useProducts, useProductMutations } from "./product.hooks";
import { ProductList } from "./product.list";
import type { Product } from "./product.types";

export function ProductWorkspace({
  category,
  subcategory,
  onBack
}: {
  category: ProductCategory;
  subcategory: ProductSubcategory;
  onBack(): void;
}) {
  const [editing, setEditing] = useState<Product | null | undefined>();
  const query = useProducts(subcategory.uuid);
  const mutations = useProductMutations(subcategory.uuid);

  if (editing !== undefined) {
    return (
      <section className="tc-stack tc-category-upsert-page">
        <Back label={`Back to ${subcategory.name}`} onClick={() => setEditing(undefined)} />
        <Heading
          title={editing ? "Edit product" : "Create a new product"}
          copy="Maintain this product, price range, order minimum and marketplace image."
        />
        <ProductForm
          subcategoryUuid={subcategory.uuid}
          busy={mutations.create.isPending || mutations.update.isPending}
          {...(editing ? { initial: editing } : {})}
          onCancel={() => setEditing(undefined)}
          onSave={(input) =>
            editing
              ? mutations.update.mutate(
                  { uuid: editing.uuid, input },
                  { onSuccess: () => setEditing(undefined) }
                )
              : mutations.create.mutate(input, { onSuccess: () => setEditing(undefined) })
          }
        />
      </section>
    );
  }

  return (
    <section className="tc-stack tc-product-view">
      <div className="tc-subcategory-top">
        <Back label={`Back to ${category.name}`} onClick={onBack} />
        <button className="tc-primary" onClick={() => setEditing(null)} type="button">
          <PlusIcon /> Add product
        </button>
      </div>
      <Heading
        title={subcategory.name}
        copy={`${subcategory.description}. Maintain products, minimum orders and indicative price ranges.`}
      />
      <ProductList
        items={query.data ?? []}
        onEdit={setEditing}
        onSuspend={(item) =>
          mutations.status.mutate({
            uuid: item.uuid,
            status: item.status === "active" ? "suspended" : "active"
          })
        }
        onDelete={(item) =>
          window.confirm(`Force delete ${item.name}?`) && mutations.remove.mutate(item.uuid)
        }
      />
    </section>
  );
}

function Back({ label, onClick }: { label: string; onClick(): void }) {
  return (
    <button className="tc-back-button" onClick={onClick} type="button">
      <ChevronLeftIcon />
      {label}
    </button>
  );
}

function Heading({ title, copy }: { title: string; copy: string }) {
  return (
    <header className="tc-section-heading">
      <span>Product catalogue</span>
      <h2>{title}</h2>
      <p>{copy}</p>
    </header>
  );
}
