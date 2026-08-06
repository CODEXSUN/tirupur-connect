import { z } from "zod";

export const sourcingRequirementSchema = z
  .object({
    category: z.string().trim().min(2, "Choose or enter a product category."),
    description: z.string().trim().min(20, "Add at least 20 characters of product specifications."),
    destination: z.string().trim().min(2, "Enter the delivery destination."),
    quantity: z.number().positive("Quantity must be greater than zero."),
    targetDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/u, "Choose a delivery date."),
    title: z.string().trim().min(5, "Requirement title must contain at least 5 characters.")
  })
  .strict();
