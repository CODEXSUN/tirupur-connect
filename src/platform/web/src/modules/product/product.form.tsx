import { useState, type FormEvent } from "react";
import { apiPost } from "../../shared/api/platform-api";
import type { Product, ProductSave } from "./product.types";
export function ProductForm({
  subcategoryUuid,
  initial,
  busy,
  onCancel,
  onSave
}: {
  subcategoryUuid: string;
  initial?: Product;
  busy: boolean;
  onCancel(): void;
  onSave(i: ProductSave): void;
}) {
  const [name, setName] = useState(initial?.name ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [min, setMin] = useState(initial?.minimumPrice ?? 0);
  const [max, setMax] = useState(initial?.maximumPrice ?? 0);
  const [moq, setMoq] = useState(initial?.minimumOrderQuantity ?? 1);
  const [unit, setUnit] = useState(initial?.unit ?? "pieces");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState(initial?.imagePath ?? "");
  const [error, setError] = useState("");
  async function submit(e: FormEvent) {
    e.preventDefault();
    try {
      let imagePath = initial?.imagePath ?? "";
      if (file) {
        const x = await apiPost<{ path: string }>("/backoffice/catalog/media", {
          collection: "products",
          dataUrl: await read(file),
          fileName: file.name
        });
        imagePath = x.path;
      }
      if (!imagePath) throw new Error("Select a product image.");
      if (max < min) throw new Error("Maximum price must be at least the minimum price.");
      onSave({
        subcategoryUuid,
        name: name.trim(),
        description: description.trim(),
        imagePath,
        minimumPrice: min,
        maximumPrice: max,
        currency: "INR",
        minimumOrderQuantity: moq,
        unit: unit.trim()
      });
    } catch (r) {
      setError(r instanceof Error ? r.message : "Unable to save product.");
    }
  }
  return (
    <form className="tc-category-upsert tc-product-upsert" onSubmit={(e) => void submit(e)}>
      <div className="tc-category-preview">
        <img alt="Product preview" src={preview || "/images/categories/tshirts-polos.jpg"} />
      </div>
      <label>
        Product name
        <input value={name} onChange={(e) => setName(e.target.value)} required />
      </label>
      <label>
        Description
        <input value={description} onChange={(e) => setDescription(e.target.value)} required />
      </label>
      <label>
        Minimum price
        <input
          type="number"
          min="0"
          step="0.01"
          value={min}
          onChange={(e) => setMin(Number(e.target.value))}
        />
      </label>
      <label>
        Maximum price
        <input
          type="number"
          min="0"
          step="0.01"
          value={max}
          onChange={(e) => setMax(Number(e.target.value))}
        />
      </label>
      <label>
        Minimum order
        <input type="number" min="1" value={moq} onChange={(e) => setMoq(Number(e.target.value))} />
      </label>
      <label>
        Unit
        <input value={unit} onChange={(e) => setUnit(e.target.value)} required />
      </label>
      <label>
        Product image
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          required={!initial}
          onChange={(e) => {
            const f = e.target.files?.[0] ?? null;
            setFile(f);
            if (f) setPreview(URL.createObjectURL(f));
          }}
        />
      </label>
      {error ? <p className="tc-upload-error">{error}</p> : null}
      <footer>
        <button className="tc-secondary" onClick={onCancel} type="button">
          Cancel
        </button>
        <button className="tc-primary" disabled={busy} type="submit">
          {initial ? "Save product" : "Add product"}
        </button>
      </footer>
    </form>
  );
}
function read(f: File) {
  return new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onerror = () => reject(new Error("Unable to read image."));
    r.onload = () => resolve(String(r.result));
    r.readAsDataURL(f);
  });
}
