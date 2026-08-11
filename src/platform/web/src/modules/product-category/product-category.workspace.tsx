import { useState } from "react";
import { ChevronLeftIcon, PlusIcon } from "lucide-react";
import { ProductSubcategoryWorkspace } from "../product-subcategory";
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
  const categories = useProductCategories();
  const create = useCreateProductCategory();
  const update = useUpdateProductCategory();
  const categoryStatus = useSetProductCategoryStatus();
  const categoryDelete = useDeleteProductCategory();
  const [categoryForm, setCategoryForm] = useState<ProductCategory | null | undefined>();
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | null>(null);
  if (categoryForm !== undefined)
    return (
      <Upsert
        title={categoryForm ? "Edit category" : "Create a new category"}
        back="Back to categories"
        onBack={() => setCategoryForm(undefined)}
      >
        <ProductCategoryForm
          busy={create.isPending || update.isPending}
          {...(categoryForm ? { initial: categoryForm } : {})}
          onCancel={() => setCategoryForm(undefined)}
          onSave={(input) =>
            categoryForm
              ? update.mutate(
                  { uuid: categoryForm.uuid, input },
                  { onSuccess: () => setCategoryForm(undefined) }
                )
              : create.mutate(input, { onSuccess: () => setCategoryForm(undefined) })
          }
        />
      </Upsert>
    );
  if (selectedCategory)
    return (
      <ProductSubcategoryWorkspace
        category={selectedCategory}
        onBack={() => setSelectedCategory(null)}
      />
    );
  return (
    <section className="tc-stack">
      <header className="tc-section-heading tc-section-heading-action">
        <div>
          <h1>Product categories</h1>
          <p>Create and manage product categories.</p>
        </div>
        <button className="tc-primary" onClick={() => setCategoryForm(null)} type="button">
          <PlusIcon /> Add category
        </button>
      </header>
      <ProductCategoryList
        items={categories.data ?? []}
        onOpen={setSelectedCategory}
        onEdit={setCategoryForm}
        onSuspend={(i) =>
          categoryStatus.mutate({
            uuid: i.uuid,
            status: i.status === "active" ? "suspended" : "active"
          })
        }
        onDelete={(i) => window.confirm(`Force delete ${i.name}?`) && categoryDelete.mutate(i.uuid)}
      />
    </section>
  );
}
function Upsert({
  title,
  back,
  onBack,
  children
}: {
  title: string;
  back: string;
  onBack(): void;
  children: React.ReactNode;
}) {
  return (
    <section className="tc-stack tc-category-upsert-page">
      <button className="tc-back-button" onClick={onBack} type="button">
        <ChevronLeftIcon />
        {back}
      </button>
      <Heading
        eyebrow="Product discovery"
        title={title}
        copy="Maintain this catalog record and its marketplace image."
      />
      {children}
    </section>
  );
}
function Heading({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) {
  return (
    <header className="tc-section-heading">
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      <p>{copy}</p>
    </header>
  );
}
