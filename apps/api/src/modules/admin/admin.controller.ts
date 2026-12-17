import { Request, Response } from "express";
import { RestaurantStatus } from "@prisma/client";
import { listRestaurants, setRestaurantStatus } from "./admin.service";
import { ok, fail } from "../../utils/response";

const STATUSES = Object.values(RestaurantStatus) as string[];

export async function getRestaurants(req: Request, res: Response) {
  const status = req.query.status as string | undefined;
  if (status && !STATUSES.includes(status)) {
    return fail(res, 400, "Invalid status");
  }
  const restaurants = await listRestaurants(
    status as RestaurantStatus | undefined,
  );
  ok(res, 200, "Restaurants fetched", restaurants);
}

function changeStatus(status: RestaurantStatus, message: string) {
  return async (req: Request<{ id: string }>, res: Response) => {
    ok(res, 200, message, await setRestaurantStatus(req.params.id, status));
  };
}

export const approve = changeStatus("ACTIVE", "Restaurant approved");
export const suspend = changeStatus("SUSPENDED", "Restaurant suspended");
