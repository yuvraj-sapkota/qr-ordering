import { z } from "zod";

// ---------- Categories ----------
export const createCategorySchema = z.object({
  name: z
    .string({ error: "Category name is required" })
    .trim()
    .min(1, { error: "Category name is required" })
    .max(50, { error: "Category name must be at most 50 characters" }),
  sortOrder: z
    .number({ error: "Sort order must be a number" })
    .int({ error: "Sort order must be a whole number" })
    .min(0, { error: "Sort order can't be negative" })
    .optional(),
});

export const updateCategorySchema = createCategorySchema
  .partial()
  .refine((d) => Object.keys(d).length > 0, {
    error: "Send at least one field to update",
  });

export type CreateCategoryInput = z.infer<typeof createCategorySchema>;
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>;

// ---------- Menu items ----------
export const createItemSchema = z.object({
  name: z
    .string({ error: "Item name is required" })
    .trim()
    .min(1, { error: "Item name is required" })
    .max(100, { error: "Item name must be at most 100 characters" }),
  description: z
    .string({ error: "Description must be text" })
    .trim()
    .max(500, { error: "Description must be at most 500 characters" })
    .optional(),
  // paise: ₹120 = 12000
  price: z
    .number({ error: "Price must be a number (in paise)" })
    .int({ error: "Price must be a whole number of paise" })
    .positive({ error: "Price must be more than 0" }),
  isVeg: z.boolean({ error: "isVeg must be true or false" }).optional(),
  isAvailable: z
    .boolean({ error: "isAvailable must be true or false" })
    .optional(),
  categoryId: z
    .string({ error: "Category is required" })
    .min(1, { error: "Category is required" }),
});

export const updateItemSchema = createItemSchema
  .partial()
  .refine((d) => Object.keys(d).length > 0, {
    error: "Send at least one field to update",
  });

export type CreateItemInput = z.infer<typeof createItemSchema>;
export type UpdateItemInput = z.infer<typeof updateItemSchema>;
