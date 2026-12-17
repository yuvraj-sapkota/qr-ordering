import bcrypt from "bcryptjs";
import { prisma } from "../../db";
import { RegisterInput } from "./auth.schema";
import jwt from "jsonwebtoken";
import { LoginInput } from "./auth.schema";
import { ApiError } from "../../utils/api-error";

function makeSlug(name: string) {
  const base = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return `${base}-${Math.random().toString(36).slice(2, 6)}`;
}

export async function registerRestaurant(input: RegisterInput) {
  const existing = await prisma.user.findUnique({
    where: { email: input.email },
  });
  if (existing) throw ApiError.conflict("Email already registered");

  const passwordHash = await bcrypt.hash(input.password, 10);

  return prisma.restaurant.create({
    data: {
      name: input.restaurantName,
      slug: makeSlug(input.restaurantName),
      phone: input.phone,
      address: input.address,
      users: {
        create: {
          name: input.ownerName,
          email: input.email,
          passwordHash,
          role: "OWNER",
        },
      },
    },
    select: { id: true, name: true, slug: true, status: true },
  });
}

export async function login(input: LoginInput) {
  const user = await prisma.user.findUnique({
    where: { email: input.email },
    include: { restaurant: true },
  });
  if (!user) throw ApiError.unauthorized("Invalid email or password");

  const ok = await bcrypt.compare(input.password, user.passwordHash);
  if (!ok) throw ApiError.unauthorized("Invalid email or password");

  if (user.role !== "SUPER_ADMIN" && user.restaurant?.status !== "ACTIVE") {
    throw ApiError.forbidden("Your restaurant is not approved yet");
  }

  const token = jwt.sign(
    { userId: user.id, role: user.role, restaurantId: user.restaurantId },
    process.env.JWT_SECRET!,
    { expiresIn: "7d" },
  );

  return { token, user: { id: user.id, name: user.name, role: user.role } };
}
