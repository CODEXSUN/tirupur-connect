import { apiDelete, apiGet, apiPatch, apiPost, apiPut } from "../../shared/api/platform-api";
import type { ProductCategory, ProductCategorySave } from "./product-category.types";
const URL = "/b2b/product-categories";
export const listProductCategories = () => apiGet<ProductCategory[]>(URL);
export const createProductCategory = (input: ProductCategorySave) =>
  apiPost<ProductCategory>(URL, input);
export const updateProductCategory = ({
  uuid,
  input
}: {
  uuid: string;
  input: ProductCategorySave;
}) => apiPut<ProductCategory>(`${URL}/${uuid}`, input);
export const setProductCategoryStatus = ({
  uuid,
  status
}: {
  uuid: string;
  status: "active" | "suspended";
}) => apiPatch(`${URL}/${uuid}/status`, { status });
export const deleteProductCategory = (uuid: string) => apiDelete(`${URL}/${uuid}`);
