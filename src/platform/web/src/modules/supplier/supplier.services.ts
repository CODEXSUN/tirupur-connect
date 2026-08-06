import { apiGet } from "../../shared/api/platform-api";
import type { SupplierRecord } from "./supplier.types";
const SUPPLIERS_URL = "/b2b/suppliers";
export function listSuppliers() {
  return apiGet<SupplierRecord[]>(SUPPLIERS_URL);
}
export function getSupplier(uuid: string) {
  return apiGet<SupplierRecord>(`${SUPPLIERS_URL}/${encodeURIComponent(uuid)}`);
}
