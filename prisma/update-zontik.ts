import { PrismaClient } from "../app/generated/prisma/client";
const prisma = new PrismaClient();
async function main() {
  const org = await prisma.organization.findFirst({ where: { name: { contains: "Центральная поликлиника" } } });
  if (!org) { console.log("Не найдено"); return; }
  await prisma.organization.update({
    where: { id: org.id },
    data: {
      name: "Центральная поликлиника (Зонтик)",
      phone: "+7 (938) 916-99-99",
      website: "https://centralclinic.ru",
      sourceInfo: "Яндекс.Карты",
      lastCheckedAt: new Date(),
    },
  });
  const branch = await prisma.branch.findFirst({ where: { organizationId: org.id, isMain: true } });
  if (branch) {
    await prisma.branch.update({
      where: { id: branch.id },
      data: {
        address: "г. Нальчик, ул. Толстого, 142",
        phone: "+7 (938) 916-99-99",
        schedule: "Ежедневно 07:00–22:00",
      },
    });
  }
  console.log("Зонтик обновлён");
}
main().catch(console.error).finally(() => prisma.$disconnect());