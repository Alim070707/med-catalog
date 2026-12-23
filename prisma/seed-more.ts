import { PrismaClient } from "../app/generated/prisma/client";

const prisma = new PrismaClient();

const orgs = [
  { name: "Клиника Зонтик", city: "nalchik", type: "diagnosticheskiy-tsentr", desc: "Частная многопрофильная клиника в Нальчике.", address: "г. Нальчик, ул. Толстого, 12" },
  { name: "Стоматология Улыбка", city: "nalchik", type: "stomatologiya", desc: "Частная стоматологическая клиника.", address: "г. Нальчик, ул. Ленина, 45" },
  { name: "МедЦентр Здоровье", city: "nalchik", type: "diagnosticheskiy-tsentr", desc: "Диагностика и лабораторные анализы.", address: "г. Нальчик, пр. Шогенцукова, 10" },
  { name: "Клиника Толстого", city: "nalchik", type: "poliklinika", desc: "Частная поликлиника на ул. Толстого.", address: "г. Нальчик, ул. Толстого, 8" },
  { name: "Стоматологическая клиника Дентал", city: "nalchik", type: "stomatologiya", desc: "Современная стоматология.", address: "г. Нальчик, ул. Кешокова, 33" },
  { name: "Медицинский центр Авиценна", city: "nalchik", type: "poliklinika", desc: "Частная многопрофильная клиника.", address: "г. Нальчик, ул. Ногмова, 25" },
  { name: "Клиника МедЭксперт", city: "prokhladny", type: "diagnosticheskiy-tsentr", desc: "Диагностический центр в Прохладном.", address: "г. Прохладный, ул. Головко, 15" },
  { name: "Стоматология Дента-Про", city: "prokhladny", type: "stomatologiya", desc: "Частная стоматология.", address: "г. Прохладный, ул. Ленина, 20" },
  { name: "Клиника Здоровье+", city: "baksan", type: "poliklinika", desc: "Частная поликлиника в Баксане.", address: "г. Баксан, ул. Ленина, 5" },
  { name: "Стоматология Баксан", city: "baksan", type: "stomatologiya", desc: "Стоматологическая помощь.", address: "г. Баксан, ул. Советская, 12" },
  { name: "МедЦентр Нарткала", city: "nartkala", type: "diagnosticheskiy-tsentr", desc: "Диагностика и УЗИ.", address: "г. Нарткала, ул. Ленина, 3" },
  { name: "Клиника Терек-Мед", city: "terek", type: "poliklinika", desc: "Частная поликлиника.", address: "г. Терек, ул. Ленина, 7" },
  { name: "МедЦентр Майский", city: "maysky", type: "poliklinika", desc: "Медицинский центр.", address: "г. Майский, ул. Ленина, 10" },
  { name: "Клиника Эльбрус", city: "tyrnyauz", type: "poliklinika", desc: "Медицинский центр в Тырныаузе.", address: "г. Тырныауз, ул. Эльбрусская, 2" },
  { name: "Стоматология Чегем", city: "chegem", type: "stomatologiya", desc: "Стоматологическая клиника.", address: "г. Чегем, ул. Ленина, 1" },
];

async function main() {
  for (const o of orgs) {
    const city = await prisma.city.findUnique({ where: { slug: o.city } });
    const type = await prisma.orgType.findUnique({ where: { slug: o.type } });
    if (!city || !type) continue;

    const slug = "org-" + (await prisma.organization.count()) + "-" + o.city;

    const exists = await prisma.organization.findFirst({ where: { name: o.name } });
    if (exists) continue;

    await prisma.organization.create({
      data: {
        name: o.name,
        slug,
        description: o.desc,
        typeId: type.id,
        cityId: city.id,
        phone: "+7 (8662) 55-00-00",
        status: "PUBLISHED",
        sourceInfo: "Демонстрационные данные",
        lastCheckedAt: new Date(),
        branches: {
          create: [{ address: o.address, phone: "+7 (8662) 55-00-00", schedule: "Пн–Пт 8:00–18:00", isMain: true }],
        },
      },
    });
  }
  console.log("More clinics seeded");
}

main().catch(console.error).finally(() => prisma.$disconnect());