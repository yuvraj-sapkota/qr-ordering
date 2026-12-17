import { RestaurantStatus } from "@prisma/client";
import { prisma } from "../../db";

export function listRestaurants(status?: RestaurantStatus) {
  return prisma.restaurant.findMany({
    where: status ? { status } : undefined,
    orderBy: { createdAt: "desc" },
    include: {
      users: { where: { role: "OWNER" }, select: { name: true, email: true } },
    },
  });
}

export function setRestaurantStatus(id: string, status: RestaurantStatus) {
  return prisma.restaurant.update({
    where: { id },
    data: { status },
    select: { id: true, name: true, status: true },
  });
}