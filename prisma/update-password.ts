import { PrismaClient } from "../app/generated/prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const hash = await bcrypt.hash("eldarmashina07", 10);
  await prisma.adminUser.upsert({
    where: { login: "admin" },
    update: { passwordHash: hash },
    create: { login: "admin", passwordHash: hash },
  });
  console.log("Password updated to eldarmashina07");
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(async () => { await prisma.$disconnect(); });