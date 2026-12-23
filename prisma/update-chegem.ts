import { PrismaClient } from "../app/generated/prisma/client";
const prisma = new PrismaClient();
async function main() {
  const org = await prisma.organization.findFirst({ where: { city: { slug: "chegem" } } });
  if (!org) { console.log("Не найдено"); return; }

  await prisma.organization.update({
    where: { id: org.id },
    data: {
      name: "Центральная районная больница имени А.А. Хацукова",
      phone: "+7 (86630) 4-12-44",
      website: "https://chegemcrb.ru",
      sourceInfo: "Яндекс.Карты / chegemcrb.ru",
      lastCheckedAt: new Date(),
    },
  });

  const branch = await prisma.branch.findFirst({ where: { organizationId: org.id, isMain: true } });
  if (branch) {
    await prisma.branch.update({
      where: { id: branch.id },
      data: {
        address: "г. Чегем, ул. Героя России А.С. Кярова, 62",
        phone: "+7 (86630) 4-12-44",
        schedule: "Пн–Пт 08:00–18:00; Сб 08:00–16:00",
      },
    });
  }
  console.log("Чегемская ЦРБ обновлена");
}
main().catch(console.error).finally(() => prisma.$disconnect());