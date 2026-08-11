import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as service from "./product-subcategory.services";
const key = (uuid: string) => ["product-subcategories", uuid] as const;
export const useProductSubcategories = (uuid: string) =>
  useQuery({ queryKey: key(uuid), queryFn: () => service.listProductSubcategories(uuid) });
export function useProductSubcategoryMutations(categoryUuid: string) {
  const client = useQueryClient();
  const refresh = () => client.invalidateQueries({ queryKey: key(categoryUuid) });
  return {
    create: useMutation({ mutationFn: service.createProductSubcategory, onSuccess: refresh }),
    update: useMutation({ mutationFn: service.updateProductSubcategory, onSuccess: refresh }),
    status: useMutation({ mutationFn: service.setProductSubcategoryStatus, onSuccess: refresh }),
    remove: useMutation({ mutationFn: service.deleteProductSubcategory, onSuccess: refresh })
  };
}
