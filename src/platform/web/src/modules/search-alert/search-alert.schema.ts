import { z } from "zod";
export const searchAlertSchema = z
  .object({
    frequency: z.enum(["instant", "daily", "weekly"]),
    market: z.string().trim().min(2),
    name: z.string().trim().min(2),
    product: z.string().trim().min(2)
  })
  .strict();
