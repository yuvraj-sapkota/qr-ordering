import { prisma } from "../../db";
import {
  CreateCategoryInput,
  UpdateCategoryInput,
  CreateItemInput,
  UpdateItemInput,
} from "./menu.schema";

// Throws if the category doesn't exist OR belongs to another restaurant
async function assertCategoryOwned(restaurantId: string, categoryId: string) {
  const category = await prisma.category.findFirst({
    where: { id: categoryId, restaurantId },
    select: { id: true },
  });
  if (!category) throw new Error("CATEGORY_NOT_FOUND");
}

// ---------- Full menu ----------
export function getMenu(restaurantId: string) {
  return prisma.category.findMany({
    where: { restaurantId },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    include: { items: { orderBy: { createdAt: "asc" } } },
  });
}

// ---------- Categories ----------
export function createCategory(
  restaurantId: string,
  input: CreateCategoryInput,
) {
  return prisma.category.create({ data: { ...input, restaurantId } });
}

export async function updateCategory(
  restaurantId: string,
  id: string,
  input: UpdateCategoryInput,
) {
  const { count } = await prisma.category.updateMany({
    where: { id, restaurantId },
    data: input,
  });
  if (count === 0) throw new Error("NOT_FOUND");
  return prisma.category.findUnique({ where: { id } });
}

export async function deleteCategory(restaurantId: string, id: string) {
  const { count } = await prisma.category.deleteMany({
    where: { id, restaurantId },
  });
  if (count === 0) throw new Error("NOT_FOUND");
}

// ---------- Items ----------
export async function createItem(restaurantId: string, input: CreateItemInput) {
  await assertCategoryOwned(restaurantId, input.categoryId);
  return prisma.menuItem.create({ data: { ...input, restaurantId } });
}

export async function updateItem(
  restaurantId: string,
  id: string,
  input: UpdateItemInput,
) {
  if (input.categoryId)
    await assertCategoryOwned(restaurantId, input.categoryId);
  const { count } = await prisma.menuItem.updateMany({
    where: { id, restaurantId },
    data: input,
  });
  if (count === 0) throw new Error("NOT_FOUND");
  return prisma.menuItem.findUnique({ where: { id } });
}

export async function deleteItem(restaurantId: string, id: string) {
  const { count } = await prisma.menuItem.deleteMany({
    where: { id, restaurantId },
  });
  if (count === 0) throw new Error("NOT_FOUND");
}
