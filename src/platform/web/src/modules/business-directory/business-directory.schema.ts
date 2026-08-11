import { z } from "zod";

export const businessDirectorySchema = z.object({
  legalName: z.string().trim().min(2),
  publicName: z.string().trim().min(2),
  kind: z.enum(["buyer", "supplier", "both"]),
  description: z.string().trim().min(20),
  city: z.string().trim().min(2),
  country: z.string().trim().min(2),
  website: z.union([z.literal(""), z.string().url()]),
  capabilities: z.array(z.string()),
  markets: z.array(z.string())
});
