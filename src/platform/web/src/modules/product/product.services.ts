import { apiDelete, apiGet, apiPatch, apiPost, apiPut } from "../../shared/api/platform-api";
import type { Product, ProductSave } from "./product.types";
const URL = "/b2b/products";
export const listProducts = (uuid: string) =>
  apiGet<Product[]>(`/b2b/product-subcategories/${uuid}/products`);
export const createProduct = (input: ProductSave) => apiPost<Product>(URL, input);
export const updateProduct = ({ uuid, input }: { uuid: string; input: ProductSave }) =>
  apiPut<Product>(`${URL}/${uuid}`, input);
export const setProductStatus = ({
  uuid,
  status
}: {
  uuid: string;
  status: "active" | "suspended";
}) => apiPatch(`${URL}/${uuid}/status`, { status });
export const deleteProduct = (uuid: string) => apiDelete(`${URL}/${uuid}`);
