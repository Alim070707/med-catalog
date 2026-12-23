import { PrismaClient } from "../app/generated/prisma/client";
const prisma = new PrismaClient();
async function main() {
  const city = await prisma.city.findUnique({ where: { slug: "prokhladny" } });
  const type = await prisma.orgType.findUnique({ where: { slug: "stomatologiya" } });
  if (!city || !type) { console.log("Город или тип не найдены"); return; }

  const exists = await prisma.organization.findFirst({ where: { name: "Дайс" } });
  if (exists) { console.log("Уже существует"); return; }

  const count = await prisma.organization.count();
  await prisma.organization.create({
    data: {
      name: "Дайс",
      slug: "org-" + (count + 1) + "-prokhladny",
      description: "Стоматологическая клиника в Прохладном.",
      typeId: type.id,
      cityId: city.id,
      phone: "+7 (928) 080-99-70",
      website: "https://dajs.clients.site",
      status: "PUBLISHED",
      sourceInfo: "Яндекс.Карты",
      lastCheckedAt: new Date(),
      branches: {
        create: [
          {
            address: "г. Прохладный, ул. Ленина, 85",
            phone: "+7 (928) 080-99-70",
            schedule: "Пн–Пт 09:00–18:00, перерыв 13:00–14:00; Сб–Вс — выходной",
            isMain: true,
          },
        ],
      },
    },
  });
  console.log("Дайс добавлена");
}
main().catch(console.error).finally(() => prisma.$disconnect());