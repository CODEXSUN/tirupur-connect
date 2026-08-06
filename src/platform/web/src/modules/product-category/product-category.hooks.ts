import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as service from "./product-category.services";
const key = ["product-categories"] as const;
export const useProductCategories = () =>
  useQuery({ queryFn: service.listProductCategories, queryKey: key });
function mutation<T, V>(fn: (value: V) => Promise<T>) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: fn,
    onSuccess: () => client.invalidateQueries({ queryKey: key })
  });
}
export const useCreateProductCategory = () => mutation(service.createProductCategory);
export const useUpdateProductCategory = () => mutation(service.updateProductCategory);
export const useSetProductCategoryStatus = () => mutation(service.setProductCategoryStatus);
export const useDeleteProductCategory = () => mutation(service.deleteProductCategory);
