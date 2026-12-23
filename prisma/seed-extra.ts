import { PrismaClient } from "../app/generated/prisma/client";

const prisma = new PrismaClient();

const orgs = [
  { name: "Городская клиническая больница №1", city: "nalchik", type: "bolnitsa", desc: "Многопрофильная больница в центре Нальчика." },
  { name: "Республиканский кардиологический центр", city: "nalchik", type: "diagnosticheskiy-tsentr", desc: "Кардиологическая помощь и диагностика." },
  { name: "Центральная районная больница г. Прохладный", city: "prokhladny", type: "bolnitsa", desc: "Круглосуточный стационар и поликлиника." },
  { name: "Стоматологическая поликлиника №1", city: "baksan", type: "stomatologiya", desc: "Стоматологическая помощь взрослым и детям." },
  { name: "Баксанская центральная районная больница", city: "baksan", type: "bolnitsa", desc: "Стационар и амбулаторный приём." },
  { name: "Центральная районная больница г. Нарткала", city: "nartkala", type: "bolnitsa", desc: "Медицинская помощь жителям Урванского района." },
  { name: "Терекская районная больница", city: "terek", type: "bolnitsa", desc: "Больница и поликлиника г. Терек." },
  { name: "Майская районная больница", city: "maysky", type: "bolnitsa", desc: "Медицинское обслуживание Майского района." },
  { name: "Тырныаузская городская больница", city: "tyrnyauz", type: "bolnitsa", desc: "Больница в Эльбрусском районе." },
  { name: "Чегемская центральная районная больница", city: "chegem", type: "bolnitsa", desc: "Стационар и поликлиника г. Чегем." },
];

async function main() {
  for (const o of orgs) {
    const city = await prisma.city.findUnique({ where: { slug: o.city } });
    const type = await prisma.orgType.findUnique({ where: { slug: o.type } });
    if (!city || !type) continue;

    const slug = o.name.toLowerCase().replace(/[^a-zа-я0-9]+/gi, "-").replace(/^-|-$/g, "") + "-" + o.city;

    const exists = await prisma.organization.findUnique({ where: { slug } });
    if (exists) continue;

    await prisma.organization.create({
      data: {
        name: o.name,
        slug,
        description: o.desc,
        typeId: type.id,
        cityId: city.id,
        phone: "+7 (8662) 00-00-00",
        status: "PUBLISHED",
        sourceInfo: "Демонстрационные данные",
        lastCheckedAt: new Date(),
        branches: {
          create: [{ address: "г. " + city.name + ", ул. Центральная, 1", phone: "+7 (8662) 00-00-00", schedule: "Пн–Пт 8:00–17:00", isMain: true }],
        },
      },
    });
  }
  console.log("Extra seed completed");
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(async () => { await prisma.$disconnect(); });