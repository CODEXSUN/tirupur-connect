import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as s from "./product.services";
const key = (u: string) => ["products", u] as const;
export const useProducts = (u: string) =>
  useQuery({ queryKey: key(u), queryFn: () => s.listProducts(u) });
export function useProductMutations(u: string) {
  const c = useQueryClient();
  const refresh = () => c.invalidateQueries({ queryKey: key(u) });
  return {
    create: useMutation({ mutationFn: s.createProduct, onSuccess: refresh }),
    update: useMutation({ mutationFn: s.updateProduct, onSuccess: refresh }),
    status: useMutation({ mutationFn: s.setProductStatus, onSuccess: refresh }),
    remove: useMutation({ mutationFn: s.deleteProduct, onSuccess: refresh })
  };
}
