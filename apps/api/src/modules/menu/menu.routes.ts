import { Router } from "express";
import { requireAuth, requireRole } from "../../middleware/auth";
import {
  getMenu,
  createCategory,
  updateCategory,
  deleteCategory,
  createItem,
  updateItem,
  deleteItem,
} from "./menu.controller";
import { validate } from "../../middleware/validate";
import {
  createCategorySchema,
  updateCategorySchema,
  createItemSchema,
  updateItemSchema,
} from "./menu.schema";

export const menuRouter = Router();

// Every menu route: must be logged in AND be a restaurant owner
menuRouter.use(requireAuth, requireRole("OWNER"));

menuRouter.get("/", getMenu);

menuRouter.post("/categories", validate(createCategorySchema), createCategory);
menuRouter.patch("/categories/:id", validate(updateCategorySchema), updateCategory);
menuRouter.delete("/categories/:id", deleteCategory);

menuRouter.post("/items", validate(createItemSchema), createItem);
menuRouter.patch("/items/:id", validate(updateItemSchema), updateItem);
menuRouter.delete("/items/:id", deleteItem);
