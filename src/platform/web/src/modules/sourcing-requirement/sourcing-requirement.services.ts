import { apiGet, apiPost } from "../../shared/api/platform-api";
import type {
  SourcingRequirementRecord,
  SourcingRequirementSave
} from "./sourcing-requirement.types";

const REQUIREMENTS_URL = "/b2b/requirements";

export function listSourcingRequirements() {
  return apiGet<SourcingRequirementRecord[]>(REQUIREMENTS_URL);
}

export function createSourcingRequirement(input: SourcingRequirementSave) {
  return apiPost<SourcingRequirementRecord>(REQUIREMENTS_URL, input);
}
