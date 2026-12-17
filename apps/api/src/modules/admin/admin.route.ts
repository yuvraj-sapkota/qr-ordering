import { Router } from "express";
import { requireAuth, requireRole } from "../../middleware/auth";
import { getRestaurants, approve, suspend } from "./admin.controller";

export const adminRouter = Router();

adminRouter.use(requireAuth, requireRole("SUPER_ADMIN"));

adminRouter.get("/restaurants", getRestaurants);
adminRouter.patch("/restaurants/:id/approve", approve);
adminRouter.patch("/restaurants/:id/suspend", suspend);
