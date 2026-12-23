import { PrismaClient } from "../app/generated/prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // 1. Города КБР
  const cities = [
    { name: "Нальчик", slug: "nalchik" },
    { name: "Прохладный", slug: "prokhladny" },
    { name: "Баксан", slug: "baksan" },
    { name: "Нарткала", slug: "nartkala" },
    { name: "Терек", slug: "terek" },
    { name: "Майский", slug: "maysky" },
    { name: "Тырныауз", slug: "tyrnyauz" },
    { name: "Чегем", slug: "chegem" },
  ];
  for (const c of cities) {
    await prisma.city.upsert({ where: { slug: c.slug }, update: {}, create: c });
  }

  // 2. Типы организаций
  const types = [
    { name: "Больница", slug: "bolnitsa" },
    { name: "Поликлиника", slug: "poliklinika" },
    { name: "Стоматология", slug: "stomatologiya" },
    { name: "Лаборатория", slug: "laboratoriya" },
    { name: "Диагностический центр", slug: "diagnosticheskiy-tsentr" },
  ];
  for (const t of types) {
    await prisma.orgType.upsert({ where: { slug: t.slug }, update: {}, create: t });
  }

  // 3. Специализации
  const specs = [
    { name: "Терапия", slug: "terapiya" },
    { name: "Кардиология", slug: "kardiologiya" },
    { name: "Педиатрия", slug: "pediatriya" },
    { name: "Стоматология", slug: "stomatologiya" },
    { name: "Хирургия", slug: "khirurgiya" },
    { name: "Неврология", slug: "nevrologiya" },
  ];
  for (const s of specs) {
    await prisma.specialization.upsert({ where: { slug: s.slug }, update: {}, create: s });
  }

  // 4. Услуги
  const services = [
    { name: "МРТ", slug: "mrt" },
    { name: "УЗИ", slug: "uzi" },
    { name: "Анализ крови", slug: "analiz-krovi" },
    { name: "Рентген", slug: "rentgen" },
    { name: "Приём терапевта", slug: "priem-terapevta" },
    { name: "Лечение зубов", slug: "lechenie-zubov" },
  ];
  for (const s of services) {
    await prisma.service.upsert({ where: { slug: s.slug }, update: {}, create: s });
  }

  // 5. Админ
  const hash = await bcrypt.hash("admin123", 10);
  await prisma.adminUser.upsert({
    where: { login: "admin" },
    update: {},
    create: { login: "admin", passwordHash: hash },
  });

  // 6. Тестовые организации
  const nalchik = await prisma.city.findUnique({ where: { slug: "nalchik" } });
  const prokhladny = await prisma.city.findUnique({ where: { slug: "prokhladny" } });
  const bolnitsa = await prisma.orgType.findUnique({ where: { slug: "bolnitsa" } });
  const stomat = await prisma.orgType.findUnique({ where: { slug: "stomatologiya" } });

  if (nalchik && bolnitsa) {
    const org1 = await prisma.organization.upsert({
      where: { slug: "respublikanskaya-klinicheskaya-bolnitsa" },
      update: {},
      create: {
        name: "Республиканская клиническая больница",
        slug: "respublikanskaya-klinicheskaya-bolnitsa",
        typeId: bolnitsa.id,
        cityId: nalchik.id,
        description: "Крупнейшее многопрофильное медицинское учреждение КБР.",
        phone: "+7 (8662) 42-11-22",
        email: "info@rkbb.ru",
        website: "https://rkbb.ru",
        sourceInfo: "Официальный сайт",
        lastCheckedAt: new Date(),
        status: "PUBLISHED",
        branches: {
          create: [
            { address: "г. Нальчик, ул. Ленина, 12", phone: "+7 (8662) 42-11-22", schedule: "Пн–Пт 8:00–17:00", isMain: true },
            { address: "г. Нальчик, ул. Кирова, 45", phone: "+7 (8662) 42-11-33", schedule: "Пн–Сб 8:00–16:00", isMain: false },
          ],
        },
      },
    });
    await prisma.organizationSpecialization.createMany({
      data: [
        { organizationId: org1.id, specializationId: (await prisma.specialization.findUnique({ where: { slug: "terapiya" } }))!.id },
        { organizationId: org1.id, specializationId: (await prisma.specialization.findUnique({ where: { slug: "kardiologiya" } }))!.id },
      ],
      skipDuplicates: true,
    });
  }

  if (prokhladny && stomat) {
    await prisma.organization.upsert({
      where: { slug: "stomatologicheskaya-poliklinika-prokhladny" },
      update: {},
      create: {
        name: "Стоматологическая поликлиника",
        slug: "stomatologicheskaya-poliklinika-prokhladny",
        typeId: stomat.id,
        cityId: prokhladny.id,
        description: "Стоматологическая помощь взрослым и детям.",
        phone: "+7 (86631) 2-15-30",
        status: "PUBLISHED",
        branches: {
          create: [{ address: "г. Прохладный, ул. Советская, 5", phone: "+7 (86631) 2-15-30", schedule: "Пн–Пт 8:00–18:00", isMain: true }],
        },
      },
    });
  }

  console.log("Seed completed");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });