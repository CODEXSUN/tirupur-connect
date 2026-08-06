import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createSourcingRequirement,
  listSourcingRequirements
} from "./sourcing-requirement.services";

export const sourcingRequirementKeys = { all: ["sourcing-requirements"] as const };

export function useSourcingRequirements() {
  return useQuery({ queryFn: listSourcingRequirements, queryKey: sourcingRequirementKeys.all });
}

export function useCreateSourcingRequirement() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createSourcingRequirement,
    onSuccess: async () => queryClient.invalidateQueries({ queryKey: sourcingRequirementKeys.all })
  });
}
