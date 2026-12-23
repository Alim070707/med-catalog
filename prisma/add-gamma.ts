import { PrismaClient } from "../app/generated/prisma/client";
const prisma = new PrismaClient();
async function main() {
  const city = await prisma.city.findUnique({ where: { slug: "prokhladny" } });
  const type = await prisma.orgType.findUnique({ where: { slug: "stomatologiya" } });
  if (!city || !type) { console.log("Город или тип не найдены"); return; }

  const exists = await prisma.organization.findFirst({ where: { name: "Гамма" } });
  if (exists) { console.log("Уже существует"); return; }

  const count = await prisma.organization.count();
  await prisma.organization.create({
    data: {
      name: "Гамма",
      slug: "org-" + (count + 1) + "-prokhladny",
      description: "Стоматологическая клиника в Прохладном.",
      typeId: type.id,
      cityId: city.id,
      phone: "+7 (86631) 7-10-10",
      website: "https://gamma-ulitsa-svobody.clients.site",
      status: "PUBLISHED",
      sourceInfo: "Яндекс.Карты",
      lastCheckedAt: new Date(),
      branches: {
        create: [
          {
            address: "г. Прохладный, ул. Свободы, 92/1 (вход со стороны дороги, напротив училища, 1 этаж)",
            phone: "+7 (86631) 7-10-10, +7 (928) 401-21-12",
            schedule: "Пн–Сб 09:00–18:00",
            isMain: true,
          },
        ],
      },
    },
  });
  console.log("Гамма добавлена");
}
main().catch(console.error).finally(() => prisma.$disconnect());