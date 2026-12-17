import { z } from "zod";

// Trims spaces, makes it lowercase, then checks it looks like an email
export const emailRule = z
  .string({ error: "Email is required" })
  .trim()
  .toLowerCase()
  .pipe(z.email({ error: "Enter a valid email address" }));

// bcrypt only uses the first 72 bytes, so we stop there
export const passwordRule = z
  .string({ error: "Password is required" })
  .min(8, { error: "Password must be at least 8 characters" })
  .max(72, { error: "Password must be at most 72 characters" });

// Exactly 10 digits
export const phoneRule = z
  .string({ error: "Phone number is required" })
  .trim()
  .regex(/^[0-9]{10}$/, { error: "Phone number must be exactly 10 digits" });
