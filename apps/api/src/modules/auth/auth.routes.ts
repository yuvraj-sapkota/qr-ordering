import { Router } from "express";
import { loginHandler, register } from "./auth.controller";
import { requireAuth } from "../../middleware/auth";
import { ok } from "../../utils/response";
import { validate } from "../../middleware/validate";
import { loginSchema, registerSchema } from "./auth.schema";

export const authRouter = Router();
authRouter.post("/restaurant/register", validate(registerSchema), register);
authRouter.post("/login", validate(loginSchema), loginHandler);
authRouter.get("/me", requireAuth, (req, res) => {
  ok(res, 200, "User fetched", { user: req.user });
});
