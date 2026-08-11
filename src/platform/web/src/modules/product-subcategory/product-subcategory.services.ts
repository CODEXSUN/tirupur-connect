import { apiDelete, apiGet, apiPatch, apiPost, apiPut } from "../../shared/api/platform-api";
import type { ProductSubcategory, ProductSubcategorySave } from "./product-subcategory.types";
const URL = "/b2b/product-subcategories";
export const listProductSubcategories = (categoryUuid: string) =>
  apiGet<ProductSubcategory[]>(`/b2b/product-categories/${categoryUuid}/subcategories`);
export const createProductSubcategory = (input: ProductSubcategorySave) =>
  apiPost<ProductSubcategory>(URL, input);
export const updateProductSubcategory = ({
  uuid,
  input
}: {
  uuid: string;
  input: ProductSubcategorySave;
}) => apiPut<ProductSubcategory>(`${URL}/${uuid}`, input);
export const setProductSubcategoryStatus = ({
  uuid,
  status
}: {
  uuid: string;
  status: "active" | "suspended";
}) => apiPatch(`${URL}/${uuid}/status`, { status });
export const deleteProductSubcategory = (uuid: string) => apiDelete(`${URL}/${uuid}`);
