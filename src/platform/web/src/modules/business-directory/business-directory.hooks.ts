import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createBusiness,
  listOwnedBusinesses,
  publishBusiness,
  updateBusiness
} from "./business-directory.services";

const key = ["business-directory", "owned"] as const;
export const useOwnedBusinesses = () => useQuery({ queryKey: key, queryFn: listOwnedBusinesses });
export function useBusinessDirectoryMutations() {
  const client = useQueryClient();
  const refresh = () => client.invalidateQueries({ queryKey: key });
  return {
    create: useMutation({ mutationFn: createBusiness, onSuccess: refresh }),
    publish: useMutation({ mutationFn: publishBusiness, onSuccess: refresh }),
    update: useMutation({
      mutationFn: ({
        uuid,
        input
      }: Parameters<typeof updateBusiness>[1] extends never
        ? never
        : { uuid: string; input: Parameters<typeof updateBusiness>[1] }) =>
        updateBusiness(uuid, input),
      onSuccess: refresh
    })
  };
}
