import { apiPost } from "../../shared/api/platform-api";
import type {
  SupplierContactRequestRecord,
  SupplierContactRequestSave
} from "./supplier-contact-request.types";
const URL = "/b2b/supplier-contact-requests";
export function createSupplierContactRequest(input: SupplierContactRequestSave) {
  return apiPost<SupplierContactRequestRecord>(URL, input);
}
