import { PrismaClient } from "../app/generated/prisma/client";
const prisma = new PrismaClient();
async function main() {
  const org = await prisma.organization.findFirst({
    where: { city: { slug: "baksan" }, name: { contains: "Баксанская" } }
  }) ?? await prisma.organization.findFirst({ where: { city: { slug: "baksan" } } });

  if (!org) { console.log("Не найдено"); return; }

  await prisma.organization.update({
    where: { id: org.id },
    data: {
      name: "Баксанская центральная районная больница",
      phone: "+7 (86634) 4-26-00",
      website: "https://vk.ru/public216670472",
      sourceInfo: "Яндекс.Карты / vk.ru",
      lastCheckedAt: new Date(),
    },
  });

  const branch = await prisma.branch.findFirst({ where: { organizationId: org.id, isMain: true } });
  if (branch) {
    await prisma.branch.update({
      where: { id: branch.id },
      data: {
        address: "г. Баксан, ул. Толстого, 13",
        phone: "+7 (86634) 4-26-00",
        schedule: "Пн–Пт 08:00–17:00; Сб 08:00–13:00",
      },
    });
  }
  console.log("Баксанская ЦРБ обновлена");
}
main().catch(console.error).finally(() => prisma.$disconnect());