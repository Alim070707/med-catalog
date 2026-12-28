import { prisma } from "./db";

async function main() {
  const res = await prisma.organization.deleteMany({
    where: { name: { contains: "Стоматологическая поликлиника №1" } }
  });
  console.log("Удалено:", res.count);
}
main().catch(console.error).finally(() => prisma.$disconnect());
