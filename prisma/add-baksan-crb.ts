import { PrismaClient } from "../app/generated/prisma/client";
const prisma = new PrismaClient();
async function main() {
  const city = await prisma.city.findUnique({ where: { slug: "baksan" } });
  const type = await prisma.orgType.findUnique({ where: { slug: "bolnitsa" } });
  if (!city || !type) { console.log("Город или тип не найдены"); return; }

  const exists = await prisma.organization.findFirst({ where: { name: { contains: "Баксанская" } } });
  if (exists) { console.log("Уже существует"); return; }

  const count = await prisma.organization.count();
  await prisma.organization.create({
    data: {
      name: "Баксанская центральная районная больница",
      slug: "org-" + (count + 1) + "-baksan",
      description: "Государственная районная больница в Баксане.",
      typeId: type.id,
      cityId: city.id,
      phone: "+7 (86634) 4-26-00",
      website: "https://vk.ru/public216670472",
      status: "PUBLISHED",
      sourceInfo: "Яндекс.Карты",
      lastCheckedAt: new Date(),
      branches: {
        create: [
          {
            address: "г. Баксан, ул. Толстого, 13",
            phone: "+7 (86634) 4-26-00",
            schedule: "Пн–Пт 08:00–17:00; Сб 08:00–13:00",
            isMain: true,
          },
        ],
      },
    },
  });
  console.log("Баксанская ЦРБ добавлена");
}
main().catch(console.error).finally(() => prisma.$disconnect());