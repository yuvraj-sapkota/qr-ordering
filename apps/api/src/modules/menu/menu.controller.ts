import { Request, Response } from "express";
import * as menu from "./menu.service";
import { ok } from "../../utils/response";

type IdReq = Request<{ id: string }>;

// The route guard guarantees an OWNER, and owners always have a restaurant
function rid(req: Request) {
  return req.user!.restaurantId!;
}

// ---------- Menu ----------
export async function getMenu(req: Request, res: Response) {
  ok(res, 200, "Menu fetched", await menu.getMenu(rid(req)));
}

// ---------- Categories ----------
export async function createCategory(req: Request, res: Response) {
  const category = await menu.createCategory(rid(req), req.body);
  ok(res, 201, "Category created", category);
}

export async function updateCategory(req: IdReq, res: Response) {
  const category = await menu.updateCategory(rid(req), req.params.id, req.body);
  ok(res, 200, "Category updated", category);
}

export async function deleteCategory(req: IdReq, res: Response) {
  await menu.deleteCategory(rid(req), req.params.id);
  ok(res, 200, "Category deleted");
}

// ---------- Items ----------
export async function createItem(req: Request, res: Response) {
  const item = await menu.createItem(rid(req), req.body);
  ok(res, 201, "Item created", item);
}

export async function updateItem(req: IdReq, res: Response) {
  const item = await menu.updateItem(rid(req), req.params.id, req.body);
  ok(res, 200, "Item updated", item);
}

export async function deleteItem(req: IdReq, res: Response) {
  await menu.deleteItem(rid(req), req.params.id);
  ok(res, 200, "Item deleted");
}
