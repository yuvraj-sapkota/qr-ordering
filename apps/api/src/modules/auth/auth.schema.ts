import { z } from "zod";
import {
  emailRule,
  passwordRule,
  phoneRule,
} from "../../utils/validation-rules";

export const registerSchema = z.object({
  restaurantName: z
    .string({ error: "Restaurant name is required" })
    .trim()
    .min(2, { error: "Restaurant name must be at least 2 characters" }),
  ownerName: z
    .string({ error: "Owner name is required" })
    .trim()
    .min(2, { error: "Owner name must be at least 2 characters" }),
  email: emailRule,
  address: z
    .string({ error: "Address is required" })
    .trim()
    .min(3, { error: "Address must be at least 3 characters" }),
  phone: phoneRule,
  password: passwordRule,
});

export type RegisterInput = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
  email: emailRule,
  // Login only checks it's not empty: the 8+ rule is for new passwords
  password: z
    .string({ error: "Password is required" })
    .min(1, { error: "Password is required" })
    .max(72, { error: "Password must be at most 72 characters" }),
});

export type LoginInput = z.infer<typeof loginSchema>;
