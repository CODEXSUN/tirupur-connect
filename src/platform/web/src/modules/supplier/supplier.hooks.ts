import { useQuery } from "@tanstack/react-query";
import { getSupplier, listSuppliers } from "./supplier.services";
export const supplierKeys = {
  all: ["suppliers"] as const,
  detail: (uuid: string) => ["suppliers", uuid] as const
};
export function useSuppliers() {
  return useQuery({ queryFn: listSuppliers, queryKey: supplierKeys.all });
}
export function useSupplier(uuid: string | null) {
  return useQuery({
    enabled: Boolean(uuid),
    queryFn: () => getSupplier(uuid!),
    queryKey: supplierKeys.detail(uuid ?? "")
  });
}
