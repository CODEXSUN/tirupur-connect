import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  decideVerification,
  listVerificationReviews,
  listVerifications,
  submitVerification
} from "./business-verification.services";
const ownedKey = ["business-verification", "owned"] as const;
const reviewKey = ["business-verification", "review"] as const;
export const useVerifications = () => useQuery({ queryKey: ownedKey, queryFn: listVerifications });
export const useVerificationReviews = () =>
  useQuery({ queryKey: reviewKey, queryFn: listVerificationReviews });
export function useVerificationMutations() {
  const client = useQueryClient();
  return {
    submit: useMutation({
      mutationFn: submitVerification,
      onSuccess: () => client.invalidateQueries({ queryKey: ownedKey })
    }),
    decide: useMutation({
      mutationFn: ({
        uuid,
        input
      }: {
        uuid: string;
        input: Parameters<typeof decideVerification>[1];
      }) => decideVerification(uuid, input),
      onSuccess: () => client.invalidateQueries({ queryKey: reviewKey })
    })
  };
}
