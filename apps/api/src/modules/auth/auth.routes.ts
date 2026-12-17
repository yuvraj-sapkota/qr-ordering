import { Router } from "express";
import { loginHandler, register } from "./auth.controller";
import { requireAuth } from "../../middleware/auth";

export const authRouter = Router();
authRouter.post("/restaurant/register", register);
authRouter.post("/login", loginHandler);
authRouter.get("/me", requireAuth, (req, res) => {
  res.json({ user: req.user });
});
