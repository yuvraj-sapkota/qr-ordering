import { z } from "zod";

// ---------- Categories ----------
export const createCategorySchema = z.object({
  name: z.string().trim().min(1).max(50),
  sortOrder: z.number().int().min(0).optional(),
});

export const updateCategorySchema = createCategorySchema
  .partial()
  .refine((d) => Object.keys(d).length > 0, {
    message: "Send at least one field to update",
  });

export type CreateCategoryInput = z.infer<typeof createCategorySchema>;
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>;

// ---------- Menu items ----------
export const createItemSchema = z.object({
  name: z.string().trim().min(1).max(100),
  description: z.string().trim().max(500).optional(),
  price: z.number().int().positive(), // paise: ₹120 = 12000
  isVeg: z.boolean().optional(),
  isAvailable: z.boolean().optional(),
  categoryId: z.string().min(1),
});

export const updateItemSchema = createItemSchema
  .partial()
  .refine((d) => Object.keys(d).length > 0, {
    message: "Send at least one field to update",
  });

export type CreateItemInput = z.infer<typeof createItemSchema>;
export type UpdateItemInput = z.infer<typeof updateItemSchema>;