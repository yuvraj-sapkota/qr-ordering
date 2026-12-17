import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import { ApiError } from "../utils/api-error";

// Turns Zod's list of problems into { fieldName: "message" }
function toFieldErrors(error: z.ZodError) {
  const fields: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "body";
    if (!fields[key]) fields[key] = issue.message; // first message per field
  }
  return fields;
}

// Use in a route: router.post("/x", validate(mySchema), handler)
export function validate(schema: z.ZodType) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      throw ApiError.badRequest("Invalid input", toFieldErrors(result.error));
    }
    req.body = result.data; // cleaned data
    next();
  };
}
