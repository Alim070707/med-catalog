import { PrismaClient } from "../app/generated/prisma/client";
const prisma = new PrismaClient();
async function main() {
  const city = await prisma.city.findUnique({ where: { slug: "maysky" } });
  const type = await prisma.orgType.findUnique({ where: { slug: "bolnitsa" } });
  if (!city || !type) { console.log("Город или тип не найдены"); return; }

  const exists = await prisma.organization.findFirst({ where: { city: { slug: "maysky" } } });
  if (exists) { console.log("Уже существует"); return; }

  const count = await prisma.organization.count();
  await prisma.organization.create({
    data: {
      name: "Центральная районная больница Майского муниципального района",
      slug: "org-" + (count + 1) + "-maysky",
      description: "Государственная районная больница в Майском.",
      typeId: type.id,
      cityId: city.id,
      phone: "+7 (86633) 2-12-55",
      email: "muz.mrb@mail.ru",
      website: "https://mayrb.ru",
      status: "PUBLISHED",
      sourceInfo: "Яндекс.Карты / mayrb.ru",
      lastCheckedAt: new Date(),
      branches: {
        create: [
          {
            address: "г. Майский, ул. Ленина, 10",
            phone: "+7 (86633) 2-12-55",
            schedule: "Пн–Пт 08:00–17:00",
            isMain: true,
          },
        ],
      },
    },
  });
  console.log("Майская ЦРБ добавлена");
}
main().catch(console.error).finally(() => prisma.$disconnect());