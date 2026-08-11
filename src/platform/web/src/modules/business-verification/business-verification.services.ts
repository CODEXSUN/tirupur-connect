import { apiGet, apiPost } from "../../shared/api/platform-api";
import type {
  VerificationApplicationInput,
  VerificationApplicationRecord
} from "./business-verification.types";
export const listVerifications = () =>
  apiGet<VerificationApplicationRecord[]>("/b2b/verifications");
export const submitVerification = (input: VerificationApplicationInput) =>
  apiPost<VerificationApplicationRecord>("/b2b/verifications", input);
export const listVerificationReviews = () =>
  apiGet<VerificationApplicationRecord[]>("/backoffice/b2b/verifications");
export const decideVerification = (
  uuid: string,
  input: { decision: "approve" | "reject"; note: string }
) =>
  apiPost<VerificationApplicationRecord>(`/backoffice/b2b/verifications/${uuid}/decision`, input);
