import { useEffect, useState, type FormEvent } from "react";
import { apiPost } from "../../shared/api/platform-api";
import { productCategorySchema } from "./product-category.schema";
import type { ProductCategory, ProductCategorySave } from "./product-category.types";

export function ProductCategoryForm({
  initial,
  onCancel,
  onSave,
  busy
}: {
  initial?: ProductCategory;
  onCancel(): void;
  onSave(input: ProductCategorySave): void;
  busy: boolean;
}) {
  const [name, setName] = useState(initial?.name ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState(initial?.imagePath ?? "");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useEffect(
    () => () => {
      if (preview.startsWith("blob:")) URL.revokeObjectURL(preview);
    },
    [preview]
  );

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setUploading(true);
    try {
      let imagePath = initial?.imagePath ?? "";
      if (file) {
        const uploaded = await apiPost<{ path: string }>("/backoffice/catalog/media", {
          collection: "categories",
          dataUrl: await readFile(file),
          fileName: file.name
        });
        imagePath = uploaded.path;
      }
      const result = productCategorySchema.safeParse({ name, description, imagePath });
      if (!result.success)
        throw new Error(result.error.issues[0]?.message ?? "Check the category details.");
      onSave(result.data);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to save category.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <form className="tc-category-upsert" onSubmit={(event) => void submit(event)}>
      <div className="tc-category-preview">
        <img alt="Category preview" src={preview || "/images/categories/tshirts-polos.jpg"} />
      </div>
      <label>
        Category name
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="e.g. T-Shirts & Polos"
          required
        />
      </label>
      <label>
        Description
        <input
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Describe products and manufacturing capability"
          required
        />
      </label>
      <label>
        Category image
        <input
          accept="image/jpeg,image/png,image/webp"
          onChange={(event) => selectFile(event.target.files?.[0] ?? null)}
          required={!initial}
          type="file"
        />
        <span className="tc-file-help">JPEG, PNG or WebP · maximum 5 MB</span>
      </label>
      {error ? (
        <p className="tc-upload-error" role="alert">
          {error}
        </p>
      ) : null}
      <footer>
        <button className="tc-secondary" onClick={onCancel} type="button">
          Cancel
        </button>
        <button className="tc-primary" disabled={busy || uploading} type="submit">
          {uploading ? "Uploading…" : initial ? "Save category" : "Add category"}
        </button>
      </footer>
    </form>
  );

  function selectFile(next: File | null) {
    setError(null);
    if (!next) return setFile(null);
    if (next.size > 5_000_000) {
      setFile(null);
      setError("Category images must be 5 MB or smaller.");
      return;
    }
    setFile(next);
    setPreview(URL.createObjectURL(next));
  }
}

function readFile(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Unable to read the selected image."));
    reader.onload = () => resolve(String(reader.result));
    reader.readAsDataURL(file);
  });
}
