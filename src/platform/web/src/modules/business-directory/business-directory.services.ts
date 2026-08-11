import { apiGet, apiPost, apiPut } from "../../shared/api/platform-api";
import type { BusinessDirectoryInput, BusinessDirectoryRecord } from "./business-directory.types";

const URL = "/b2b/businesses";
export const listOwnedBusinesses = () => apiGet<BusinessDirectoryRecord[]>("/b2b/my-businesses");
export const createBusiness = (input: BusinessDirectoryInput) =>
  apiPost<BusinessDirectoryRecord>(URL, input);
export const updateBusiness = (uuid: string, input: BusinessDirectoryInput) =>
  apiPut<BusinessDirectoryRecord>(`${URL}/${uuid}`, input);
export const publishBusiness = (uuid: string) =>
  apiPost<BusinessDirectoryRecord>(`${URL}/${uuid}/publish`);
