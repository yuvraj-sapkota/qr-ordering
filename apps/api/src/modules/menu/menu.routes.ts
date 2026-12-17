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

export const menuRouter = Router();

// Every menu route: must be logged in AND be a restaurant owner
menuRouter.use(requireAuth, requireRole("OWNER"));

menuRouter.get("/", getMenu);

menuRouter.post("/categories", createCategory);
menuRouter.patch("/categories/:id", updateCategory);
menuRouter.delete("/categories/:id", deleteCategory);

menuRouter.post("/items", createItem);
menuRouter.patch("/items/:id", updateItem);
menuRouter.delete("/items/:id", deleteItem);
