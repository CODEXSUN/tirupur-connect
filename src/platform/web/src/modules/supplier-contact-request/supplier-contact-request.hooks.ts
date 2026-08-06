import { useMutation } from "@tanstack/react-query";
import { createSupplierContactRequest } from "./supplier-contact-request.services";
export function useCreateSupplierContactRequest() {
  return useMutation({ mutationFn: createSupplierContactRequest });
}
