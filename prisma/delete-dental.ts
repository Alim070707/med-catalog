import { PrismaClient } from "../app/generated/prisma/client";
const prisma = new PrismaClient();
async function main() {
  const org = await prisma.organization.findFirst({ where: { name: { contains: "Дентал" }, city: { slug: "nalchik" } } });
  if (!org) { console.log("Не найдено"); return; }
  await prisma.organization.delete({ where: { id: org.id } });
  console.log("Удалено:", org.name);
}
main().catch(console.error).finally(() => prisma.$disconnect());