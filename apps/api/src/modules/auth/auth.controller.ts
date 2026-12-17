import { Request, Response } from "express";
import { loginSchema, registerSchema } from "./auth.schema";
import { login, registerRestaurant } from "./auth.service";

export async function register(req: Request, res: Response) {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    return res
      .status(400)
      .json({ error: "Invalid input", details: parsed.error.flatten() });
  }
  try {
    const restaurant = await registerRestaurant(parsed.data);
    res
      .status(201)
      .json({ restaurant, message: "Registered. Waiting for approval." });
  } catch (err) {
    if (
      (err instanceof Error && err.message === "EMAIL_TAKEN") ||
      (err as { code?: string })?.code === "P2002"
    ) {
      return res.status(409).json({ error: "Email already registered" });
    }
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
}

export async function loginHandler(req: Request, res: Response) {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid input" });
  }
  try {
    res.json(await login(parsed.data));
  } catch (err) {
    if (err instanceof Error && err.message === "INVALID_CREDENTIALS") {
      return res.status(401).json({ error: "Invalid email or password" });
    }
    if (err instanceof Error && err.message === "RESTAURANT_NOT_ACTIVE") {
      return res
        .status(403)
        .json({ error: "Your restaurant is not approved yet" });
    }
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
}
