import { z } from "zod";
export const verificationSchema = z.object({
  businessUuid: z.string().uuid(),
  requestedState: z.enum([
    "basic_verified",
    "business_verified",
    "capability_verified",
    "fully_verified"
  ]),
  evidence: z
    .array(
      z.object({
        kind: z.enum([
          "business_registration",
          "tax_registration",
          "factory_address",
          "certification",
          "export_record"
        ]),
        reference: z.string().trim().min(2),
        filePath: z.string().trim().min(2)
      })
    )
    .min(1)
});
