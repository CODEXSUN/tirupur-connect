import { useState, type FormEvent } from "react";
import { productCategorySchema } from "./product-category.schema";
import type { ProductCategory, ProductCategorySave } from "./product-category.types";
export function ProductCategoryForm({
  initial,
  onCancel,
  onSave,
  busy
}: {
  initial?: ProductCategory;
  onCancel: () => void;
  onSave: (input: ProductCategorySave) => void;
  busy: boolean;
}) {
  const [name, setName] = useState(initial?.name ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [imagePath, setImagePath] = useState(initial?.imagePath ?? "");
  const [error, setError] = useState<string | null>(null);
  function submit(event: FormEvent) {
    event.preventDefault();
    const result = productCategorySchema.safeParse({ name, description, imagePath });
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Check the category details.");
      return;
    }
    onSave(result.data);
  }
  return (
    <form className="tc-catalog-upsert" onSubmit={submit}>
      {imagePath ? <img alt="Category preview" src={imagePath} /> : null}
      {error ? <p className="tc-form-error">{error}</p> : null}
      <label>
        Category name
        <input value={name} onChange={(event) => setName(event.target.value)} required />
      </label>
      <label>
        Description
        <input
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          required
        />
      </label>
      <label>
        Image path
        <input
          value={imagePath}
          onChange={(event) => setImagePath(event.target.value)}
          placeholder="/images/categories/category.jpg"
          required
        />
      </label>
      <footer>
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" disabled={busy}>
          {initial ? "Save category" : "Add category"}
        </button>
      </footer>
    </form>
  );
}
