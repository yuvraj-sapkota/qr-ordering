import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const rawEmail = process.env.SUPER_ADMIN_EMAIL;
  const password = process.env.SUPER_ADMIN_PASSWORD;

  // Fail with a clear message if the .env values are missing
  if (!rawEmail || !password) {
    throw new Error(
      "Set SUPER_ADMIN_EMAIL and SUPER_ADMIN_PASSWORD in apps/api/.env",
    );
  }
  if (password.length < 8 || password.length > 72) {
    throw new Error("SUPER_ADMIN_PASSWORD must be 8 to 72 characters");
  }

  const email = rawEmail.trim().toLowerCase();
  const passwordHash = await bcrypt.hash(password, 10);

  // upsert = create the Super Admin if missing, do nothing if it exists.
  // That makes the seed safe to run more than once.
  await prisma.user.upsert({
    where: { email },
    update: {},
    create: { name: "Super Admin", email, passwordHash, role: "SUPER_ADMIN" },
  });
  console.log(`Super Admin ready: ${email}`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
