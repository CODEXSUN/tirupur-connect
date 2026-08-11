import { z } from "zod";

export const productSchema = z
  .object({
    subcategoryUuid: z.string().trim().min(1),
    name: z.string().trim().min(2).max(180),
    description: z.string().trim().min(2).max(500),
    imagePath: z.string().trim().min(1).max(500),
    minimumPrice: z.number().min(0),
    maximumPrice: z.number().min(0),
    currency: z.string().trim().length(3),
    minimumOrderQuantity: z.number().int().positive(),
    unit: z.string().trim().min(1).max(40)
  })
  .refine((value) => value.maximumPrice >= value.minimumPrice, {
    message: "Maximum price must be at least the minimum price.",
    path: ["maximumPrice"]
  });
