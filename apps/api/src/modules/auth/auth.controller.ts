import { Request, Response } from "express";
import { login, registerRestaurant } from "./auth.service";
import { ok } from "../../utils/response";

export async function register(req: Request, res: Response) {
  const restaurant = await registerRestaurant(req.body);
  ok(res, 201, "Registered. Waiting for approval.", restaurant);
}

export async function loginHandler(req: Request, res: Response) {
  ok(res, 200, "Login successful", await login(req.body));
}
