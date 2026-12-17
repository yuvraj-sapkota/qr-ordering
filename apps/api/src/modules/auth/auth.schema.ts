import { z } from "zod";

export const registerSchema = z.object({
  restaurantName: z.string().min(2),
  ownerName: z.string().min(2),
  email: z.string().trim().toLowerCase().email(),
  address: z.string().min(3),
  phone: z.string().min(7),
  // bcrypt only uses the first 72 bytes of a password, so reject longer ones
  password: z.string().min(8).max(72),
});

export type RegisterInput = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(1).max(72),
});

export type LoginInput = z.infer<typeof loginSchema>;
