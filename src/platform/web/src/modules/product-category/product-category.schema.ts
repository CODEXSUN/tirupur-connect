import { z } from "zod";
export const productCategorySchema = z.object({
  name: z.string().trim().min(2).max(140),
  description: z.string().trim().min(2).max(300),
  imagePath: z.string().trim().min(1).max(500)
});
