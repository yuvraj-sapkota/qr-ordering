import { RestaurantStatus } from "@prisma/client";
import { prisma } from "../../db";
import { ApiError } from "../../utils/api-error";

export function listRestaurants(status?: RestaurantStatus) {
  return prisma.restaurant.findMany({
    where: status ? { status } : undefined,
    orderBy: { createdAt: "desc" },
    include: {
      users: { where: { role: "OWNER" }, select: { name: true, email: true } },
    },
  });
}

export async function setRestaurantStatus(
  id: string,
  status: RestaurantStatus,
) {
  const { count } = await prisma.restaurant.updateMany({
    where: { id },
    data: { status },
  });
  if (count === 0) throw ApiError.notFound("Restaurant not found");

  return prisma.restaurant.findUnique({
    where: { id },
    select: { id: true, name: true, status: true },
  });
}
