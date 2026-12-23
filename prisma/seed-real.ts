import { PrismaClient } from "../app/generated/prisma/client";
const prisma = new PrismaClient();

const orgs = [
  { name: "Центральная поликлиника (Зонтик)", city: "nalchik", type: "poliklinika", address: "г. Нальчик, ул. Толстого, 142", phone: "+7 938 916-99-99", website: "https://centralclinic.ru", schedule: "Ежедневно 08:00–20:00", desc: "Частная многопрофильная клиника, ОМС и ДМС. Терапевты, кардиологи, неврологи, УЗИ, ЭКГ, анализы." },
  { name: "Дентал Центр", city: "nalchik", type: "stomatologiya", address: "г. Нальчик, просп. Ленина, 45", phone: "+7 (929) 111-01-00", website: "https://dental-center.pro", schedule: "Ежедневно 09:00–19:00", desc: "Стоматологическая клиника: лечение, имплантация, протезирование." },
  { name: "Республиканская клиническая больница", city: "nalchik", type: "bolnitsa", address: "г. Нальчик, ул. Ленина, 12", phone: "+7 (8662) 42-11-22", website: "https://rkbb.ru", schedule: "Пн–Пт 8:00–17:00", desc: "Крупнейшее многопрофильное медицинское учреждение КБР." },
  { name: "Стоматологическая поликлиника", city: "prokhladny", type: "stomatologiya", address: "г. Прохладный, ул. Советская, 5", phone: "+7 (86631) 2-15-30", schedule: "Пн–Пт 8:00–18:00", desc: "Стоматологическая помощь взрослым и детям." },
  { name: "Терекская центральная районная больница", city: "terek", type: "bolnitsa", address: "г. Терек, ул. Панагова, 110", phone: "+7 (86632) 41-041", schedule: "Пн–Пт 8:00–17:00, Сб 8:00–13:00", desc: "Больница и поликлиника г. Терек." },
  { name: "Урванская центральная районная больница", city: "nartkala", type: "bolnitsa", address: "г. Нарткала, ул. Кахунская, 59", phone: "8 (86635) 4-10-50", schedule: "Пн–Пт 7:30–20:00, Сб 7:30–19:00", desc: "Медицинская помощь жителям Урванского района." },
  { name: "Тырныаузская городская больница", city: "tyrnyauz", type: "bolnitsa", address: "г. Тырныауз, ул. Гызыева, 16", phone: "+7 (86638) 42-105", schedule: "Пн–Пт 8:00–17:00", desc: "Больница в Эльбрусском районе." },
];

async function main() {
  for (const o of orgs) {
    const city = await prisma.city.findUnique({ where: { slug: o.city } });
    const type = await prisma.orgType.findUnique({ where: { slug: o.type } });
    if (!city || !type) continue;
    const exists = await prisma.organization.findFirst({ where: { name: o.name } });
    if (exists) continue;
    const slug = "org-" + (await prisma.organization.count()) + "-" + o.city;
    await prisma.organization.create({
      data: {
        name: o.name, slug, description: o.desc, typeId: type.id, cityId: city.id,
        phone: o.phone, website: o.website ?? null, status: "PUBLISHED",
        sourceInfo: "Яндекс.Карты / ProDoctorov", lastCheckedAt: new Date(),
        branches: { create: [{ address: o.address, phone: o.phone, schedule: o.schedule, isMain: true }] },
      },
    });
  }
  console.log("Реальные клиники добавлены");
}
main().catch(console.error).finally(() => prisma.$disconnect());