import { Request, Response } from "express";
import * as menu from "./menu.service";
import {
  createCategorySchema,
  updateCategorySchema,
  createItemSchema,
  updateItemSchema,
} from "./menu.schema";
import { ok, fail } from "../../utils/response";

type IdReq = Request<{ id: string }>;

// The route guard guarantees an OWNER, and owners always have a restaurant
function rid(req: Request) {
  return req.user!.restaurantId!;
}

// One place that turns service errors into HTTP responses
function handleError(res: Response, err: unknown) {
  const msg = err instanceof Error ? err.message : "";
  const code = (err as { code?: string })?.code;

  if (msg === "NOT_FOUND") return fail(res, 404, "Not found");
  if (msg === "CATEGORY_NOT_FOUND") return fail(res, 404, "Category not found");
  if (code === "P2002")
    return fail(res, 409, "A category with this name already exists");
  if (code === "P2003")
    return fail(res, 409, "Category still has items. Move or delete them first");

  console.error(err);
  return fail(res, 500, "Something went wrong");
}

// ---------- Menu ----------
export async function getMenu(req: Request, res: Response) {
  try {
    ok(res, 200, "Menu fetched", await menu.getMenu(rid(req)));
  } catch (err) {
    handleError(res, err);
  }
}

// ---------- Categories ----------
export async function createCategory(req: Request, res: Response) {
  const parsed = createCategorySchema.safeParse(req.body);
  if (!parsed.success)
    return fail(res, 400, "Invalid input", parsed.error.flatten());
  try {
    const category = await menu.createCategory(rid(req), parsed.data);
    ok(res, 201, "Category created", category);
  } catch (err) {
    handleError(res, err);
  }
}

export async function updateCategory(req: IdReq, res: Response) {
  const parsed = updateCategorySchema.safeParse(req.body);
  if (!parsed.success)
    return fail(res, 400, "Invalid input", parsed.error.flatten());
  try {
    const category = await menu.updateCategory(
      rid(req),
      req.params.id,
      parsed.data,
    );
    ok(res, 200, "Category updated", category);
  } catch (err) {
    handleError(res, err);
  }
}

export async function deleteCategory(req: IdReq, res: Response) {
  try {
    await menu.deleteCategory(rid(req), req.params.id);
    ok(res, 200, "Category deleted");
  } catch (err) {
    handleError(res, err);
  }
}

// ---------- Items ----------
export async function createItem(req: Request, res: Response) {
  const parsed = createItemSchema.safeParse(req.body);
  if (!parsed.success)
    return fail(res, 400, "Invalid input", parsed.error.flatten());
  try {
    const item = await menu.createItem(rid(req), parsed.data);
    ok(res, 201, "Item created", item);
  } catch (err) {
    handleError(res, err);
  }
}

export async function updateItem(req: IdReq, res: Response) {
  const parsed = updateItemSchema.safeParse(req.body);
  if (!parsed.success)
    return fail(res, 400, "Invalid input", parsed.error.flatten());
  try {
    const item = await menu.updateItem(rid(req), req.params.id, parsed.data);
    ok(res, 200, "Item updated", item);
  } catch (err) {
    handleError(res, err);
  }
}

export async function deleteItem(req: IdReq, res: Response) {
  try {
    await menu.deleteItem(rid(req), req.params.id);
    ok(res, 200, "Item deleted");
  } catch (err) {
    handleError(res, err);
  }
}
