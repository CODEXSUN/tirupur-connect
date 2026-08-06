import { z } from "zod";
export const supplierContactRequestSchema = z
  .object({
    callbackDate: z.string().optional(),
    callbackTime: z.string().optional(),
    company: z.string().trim().min(2, "Enter your company name."),
    deliveryDate: z.string().optional(),
    details: z.string().trim().min(10, "Add a short sourcing summary."),
    email: z.string().email("Enter a valid business email."),
    kind: z.enum(["enquiry", "callback"]),
    name: z.string().trim().min(2, "Enter your full name."),
    phone: z.string().trim().min(6, "Enter a valid phone number."),
    product: z.string().optional(),
    quantity: z.string().optional(),
    supplierUuid: z.string().length(8),
    targetMarket: z.string().optional()
  })
  .strict()
  .superRefine((value, context) => {
    if (value.kind === "enquiry") {
      for (const field of ["product", "quantity", "deliveryDate", "targetMarket"] as const)
        if (!value[field])
          context.addIssue({ code: "custom", message: `Complete ${field}.`, path: [field] });
    }
    if (value.kind === "callback") {
      for (const field of ["callbackDate", "callbackTime"] as const)
        if (!value[field])
          context.addIssue({ code: "custom", message: `Complete ${field}.`, path: [field] });
    }
  });
