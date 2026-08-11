import { useState } from "react";
import { ChevronLeftIcon, PlusIcon } from "lucide-react";
import { ProductWorkspace } from "../product";
import type { ProductCategory } from "../product-category/product-category.types";
import { ProductSubcategoryForm } from "./product-subcategory.form";
import {
  useProductSubcategories,
  useProductSubcategoryMutations
} from "./product-subcategory.hooks";
import { ProductSubcategoryList } from "./product-subcategory.list";
import type { ProductSubcategory } from "./product-subcategory.types";

export function ProductSubcategoryWorkspace({
  category,
  onBack
}: {
  category: ProductCategory;
  onBack(): void;
}) {
  const [selected, setSelected] = useState<ProductSubcategory | null>(null);
  const [editing, setEditing] = useState<ProductSubcategory | null | undefined>();
  const query = useProductSubcategories(category.uuid);
  const mutations = useProductSubcategoryMutations(category.uuid);

  if (selected) {
    return (
      <ProductWorkspace
        category={category}
        subcategory={selected}
        onBack={() => setSelected(null)}
      />
    );
  }

  if (editing !== undefined) {
    return (
      <section className="tc-stack tc-category-upsert-page">
        <Back label={`Back to ${category.name}`} onClick={() => setEditing(undefined)} />
        <Heading
          title={editing ? "Edit subcategory" : "Create a new subcategory"}
          copy="Maintain this subcategory and its marketplace image."
        />
        <ProductSubcategoryForm
          categoryUuid={category.uuid}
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
    <section className="tc-stack tc-subcategory-view">
      <div className="tc-subcategory-top">
        <Back label="All categories" onClick={onBack} />
        <button className="tc-primary" onClick={() => setEditing(null)} type="button">
          <PlusIcon /> Add subcategory
        </button>
      </div>
      <Heading
        title={category.name}
        copy={`${category.description}. Open a product group to manage its products and pricing.`}
      />
      <ProductSubcategoryList
        items={query.data ?? []}
        onOpen={setSelected}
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
      <span>Product discovery</span>
      <h2>{title}</h2>
      <p>{copy}</p>
    </header>
  );
}
