import { Request, Response, NextFunction } from "express";
import { Prisma } from "@prisma/client";
import { ApiError } from "../utils/api-error";
import { fail } from "../utils/response";

// Runs when no route matched the URL
export function notFound(req: Request, res: Response) {
  fail(res, 404, `Route not found: ${req.method} ${req.originalUrl}`);
}

// Runs when any route throws an error
export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  // 1. Our own errors already know their status and message
  if (err instanceof ApiError) {
    return fail(res, err.statusCode, err.message, err.details);
  }

  // 2. Request body is broken JSON
  if (err instanceof SyntaxError && "body" in err) {
    return fail(res, 400, "Invalid JSON in request body");
  }

  // 3. Known database errors from Prisma
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === "P2002") return fail(res, 409, "Already exists");
    if (err.code === "P2003")
      return fail(res, 400, "Linked record does not exist");
    if (err.code === "P2025") return fail(res, 404, "Not found");
  }

  // 4. Anything else is a bug: log it, hide details from the user
  console.error(err);
  fail(res, 500, "Something went wrong");
}
