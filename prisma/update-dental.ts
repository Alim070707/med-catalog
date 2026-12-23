import { PrismaClient } from "../app/generated/prisma/client";
const prisma = new PrismaClient();

async function main() {
  const org = await prisma.organization.findFirst({ where: { name: { contains: "Улыбка" } } });
  if (!org) { console.log("Улыбка не найден"); return; }

  await prisma.organization.update({
    where: { id: org.id },
    data: {
      name: "Дентал Центр",
      description: "Стоматологическая клиника в центре Нальчика. Лечение, имплантация, протезирование, гигиена.",
      phone: "+7 (929) 111-01-00",
      website: "https://dental-center.pro",
      sourceInfo: "Яндекс.Карты",
      lastCheckedAt: new Date(),
    },
  });

  const branch = await prisma.branch.findFirst({ where: { organizationId: org.id, isMain: true } });
  if (branch) {
    await prisma.branch.update({
      where: { id: branch.id },
      data: {
        address: "г. Нальчик, просп. Ленина, 45",
        phone: "+7 (929) 111-01-00",
        schedule: "Ежедневно 09:00–19:00",
      },
    });
  }
  console.log("Дентал Центр обновлён");
}
main().catch(console.error).finally(() => prisma.$disconnect());