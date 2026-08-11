import { apiGet } from "../../shared/api/platform-api";
import type { BusinessDirectoryRecord } from "../business-directory/business-directory.types";
import type { SupplierRecord } from "./supplier.types";
const SUPPLIERS_URL = "/b2b/businesses";
export async function listSuppliers() {
  return (await apiGet<BusinessDirectoryRecord[]>(SUPPLIERS_URL))
    .filter((item) => item.kind !== "buyer")
    .map(map);
}
export async function getSupplier(uuid: string) {
  return map(await apiGet<BusinessDirectoryRecord>(`${SUPPLIERS_URL}/${encodeURIComponent(uuid)}`));
}
function map(item: BusinessDirectoryRecord): SupplierRecord {
  return {
    capabilities: item.capabilities,
    capacity: "Not provided",
    capacityValue: 0,
    certifications: [],
    createdAt: item.createdAt,
    id: item.id,
    leadTime: "Ask supplier",
    market: item.markets.join(" · ") || "Not provided",
    markets: item.markets,
    moq: "Ask supplier",
    name: item.publicName,
    since: new Date(item.createdAt).getUTCFullYear().toString(),
    specialty: item.description,
    status: item.status === "suspended" ? "suspended" : "active",
    uuid: item.uuid,
    verificationState: item.verificationState
  };
}
