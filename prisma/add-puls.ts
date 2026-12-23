import { PrismaClient } from "../app/generated/prisma/client";
const prisma = new PrismaClient();
async function main() {
  const city = await prisma.city.findUnique({ where: { slug: "baksan" } });
  const type = await prisma.orgType.findUnique({ where: { slug: "poliklinika" } });
  if (!city || !type) { console.log("Город или тип не найдены"); return; }

  const exists = await prisma.organization.findFirst({ where: { name: { contains: "Пульс" } } });
  if (exists) { console.log("Уже существует"); return; }

  const count = await prisma.organization.count();
  await prisma.organization.create({
    data: {
      name: "Клиника Пульс",
      slug: "org-" + (count + 1) + "-baksan",
      description: "Частная многопрофильная клиника в Баксане.",
      typeId: type.id,
      cityId: city.id,
      phone: "+7 (938) 080-31-33",
      website: "https://clinicpuls.ru",
      status: "PUBLISHED",
      sourceInfo: "Яндекс.Карты",
      lastCheckedAt: new Date(),
      branches: {
        create: [
          {
            address: "г. Баксан, ул. имени Ю.А. Гагарина, 136А",
            phone: "+7 (938) 080-31-33",
            schedule: "Ежедневно 07:00–00:00",
            isMain: true,
          },
        ],
      },
    },
  });
  console.log("Клиника Пульс добавлена");
}
main().catch(console.error).finally(() => prisma.$disconnect());