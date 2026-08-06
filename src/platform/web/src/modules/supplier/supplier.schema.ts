import { z } from "zod";
export const supplierFiltersSchema = z
  .object({
    capability: z.string(),
    capacity: z.string(),
    market: z.string(),
    query: z.string().max(160)
  })
  .strict();
