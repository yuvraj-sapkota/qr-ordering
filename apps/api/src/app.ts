import express from "express";
import { prisma } from "./db";
import { authRouter } from "./modules/auth/auth.routes";
import { adminRouter } from "./modules/admin/admin.route";
import { menuRouter } from "./modules/menu/menu.routes";
import { notFound, errorHandler } from "./middleware/error";

export const app = express();

app.use(express.json());
app.use("/auth", authRouter);
app.use("/admin", adminRouter);
app.use("/menu", menuRouter);

app.get("/health", async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ api: "ok", db: "ok" });
  } catch {
    res.status(500).json({ api: "ok", db: "error" });
  }
});

app.use(notFound);
app.use(errorHandler);
