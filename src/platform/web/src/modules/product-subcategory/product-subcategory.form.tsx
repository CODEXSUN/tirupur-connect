import { useState, type FormEvent } from "react";
import { apiPost } from "../../shared/api/platform-api";
import type { ProductSubcategory, ProductSubcategorySave } from "./product-subcategory.types";
export function ProductSubcategoryForm({
  categoryUuid,
  initial,
  busy,
  onCancel,
  onSave
}: {
  categoryUuid: string;
  initial?: ProductSubcategory;
  busy: boolean;
  onCancel(): void;
  onSave(input: ProductSubcategorySave): void;
}) {
  const [name, setName] = useState(initial?.name ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState(initial?.imagePath ?? "");
  const [error, setError] = useState("");
  async function submit(event: FormEvent) {
    event.preventDefault();
    try {
      let imagePath = initial?.imagePath ?? "";
      if (file) {
        const uploaded = await apiPost<{ path: string }>("/backoffice/catalog/media", {
          collection: "subcategories",
          dataUrl: await read(file),
          fileName: file.name
        });
        imagePath = uploaded.path;
      }
      if (!imagePath) throw new Error("Select a subcategory image.");
      onSave({ categoryUuid, name: name.trim(), description: description.trim(), imagePath });
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to save subcategory.");
    }
  }
  return (
    <form className="tc-category-upsert" onSubmit={(event) => void submit(event)}>
      <div className="tc-category-preview">
        <img alt="Subcategory preview" src={preview || "/images/categories/tshirts-polos.jpg"} />
      </div>
      <label>
        Subcategory name
        <input value={name} onChange={(e) => setName(e.target.value)} required />
      </label>
      <label>
        Description
        <input value={description} onChange={(e) => setDescription(e.target.value)} required />
      </label>
      <label>
        Subcategory image
        <input
          accept="image/jpeg,image/png,image/webp"
          type="file"
          required={!initial}
          onChange={(e) => {
            const next = e.target.files?.[0] ?? null;
            if (next && next.size > 5_000_000) return setError("Images must be 5 MB or smaller.");
            setFile(next);
            if (next) setPreview(URL.createObjectURL(next));
          }}
        />
        <span className="tc-file-help">JPEG, PNG or WebP · maximum 5 MB</span>
      </label>
      {error ? <p className="tc-upload-error">{error}</p> : null}
      <footer>
        <button className="tc-secondary" onClick={onCancel} type="button">
          Cancel
        </button>
        <button className="tc-primary" disabled={busy} type="submit">
          {initial ? "Save subcategory" : "Add subcategory"}
        </button>
      </footer>
    </form>
  );
}
function read(file: File) {
  return new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onerror = () => reject(new Error("Unable to read image."));
    r.onload = () => resolve(String(r.result));
    r.readAsDataURL(file);
  });
}
