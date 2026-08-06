import { apiDelete, apiGet, apiPatch, apiPost } from "../../shared/api/platform-api";
import type { SearchAlertRecord, SearchAlertSave } from "./search-alert.types";
const URL = "/b2b/search-alerts";
export function listSearchAlerts() {
  return apiGet<SearchAlertRecord[]>(URL);
}
export function createSearchAlert(input: SearchAlertSave) {
  return apiPost<SearchAlertRecord>(URL, input);
}
export function setSearchAlertStatus(uuid: string, status: "active" | "paused") {
  return apiPatch<{ status: "active" | "paused"; uuid: string }>(`${URL}/${uuid}/status`, {
    status
  });
}
export function deleteSearchAlert(uuid: string) {
  return apiDelete<{ deleted: boolean; uuid: string }>(`${URL}/${uuid}`);
}
