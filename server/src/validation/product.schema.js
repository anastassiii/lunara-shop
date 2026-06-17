import { z } from "zod";

export const productSchema = z.object({
  name: z.string().min(1),
  sku: z.string().optional(),
  category: z.string().min(1),
  price: z.number().positive(),

  material: z.string().optional(),
  description: z.string().optional(),

  image: z.string().optional(),
  imageHover: z.string().nullable().optional(),

  images: z.array(z.string()).optional(),
  sizes: z.array(z.string()).optional(),

  rating: z.number().min(0).max(5).optional(),
  isNew: z.boolean().optional(),
});