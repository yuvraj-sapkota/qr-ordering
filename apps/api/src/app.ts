import express from "express";
import { prisma } from "./db";

export const app = express();

app.use(express.json());

app.get("/health", async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ api: "ok", db: "ok" });
  } catch {
    res.status(500).json({ api: "ok", db: "error" });
  }
});