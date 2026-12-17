import { Request, Response } from "express";
import { RestaurantStatus } from "@prisma/client";
import { listRestaurants, setRestaurantStatus } from "./admin.service";

const STATUSES = Object.values(RestaurantStatus) as string[];

export async function getRestaurants(req: Request, res: Response) {
  const status = req.query.status as string | undefined;
  if (status && !STATUSES.includes(status)) {
    return res.status(400).json({ error: "Invalid status" });
  }
  res.json(await listRestaurants(status as RestaurantStatus | undefined));
}

function changeStatus(status: RestaurantStatus) {
  return async (req: Request<{ id: string }>, res: Response) => {
    try {
      res.json(await setRestaurantStatus(req.params.id, status));
    } catch (err) {
      if ((err as { code?: string })?.code === "P2025") {
        return res.status(404).json({ error: "Restaurant not found" });
      }
      console.error(err);
      res.status(500).json({ error: "Something went wrong" });
    }
  };
}

export const approve = changeStatus("ACTIVE");
export const suspend = changeStatus("SUSPENDED");
