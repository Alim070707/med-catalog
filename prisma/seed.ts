import { prisma } from "./db";
import bcrypt from "bcryptjs";

type RealOrg = {
  name: string;
  slug: string;
  typeSlug: string;
  citySlug: string;
  description?: string;
  phone?: string;
  email?: string;
  website?: string;
  yandexUrl?: string;
  sourceInfo?: string;
  branches: {
    address: string;
    phone?: string;
    schedule?: string;
    isMain?: boolean;
  }[];
  specializations?: string[];
  services?: string[];
};

const realOrgs: RealOrg[] = [
  {
    name: "Детское поликлиническое отделение № 1",
    slug: "detskoe-poliklinicheskoe-otdelenie-1",
    typeSlug: "poliklinika",
    citySlug: "nalchik",
    description: "Детское поликлиническое отделение в Нальчике.",
    phone: "+7 (8662) 42-63-33",
    yandexUrl: "https://yandex.ru/maps/?text=Нальчик, ул. Головко, 18",
    sourceInfo: "Яндекс Карты",
    branches: [
      {
        address: "г. Нальчик, ул. Головко, 18",
        phone: "+7 (8662) 42-63-33, +7 (8662) 42-32-56",
        schedule: "Пн–Пт 07:00–19:00, Сб 07:00–18:00, Вс выходной",
        isMain: true,
      },
    ],
    specializations: ["pediatriya"],
    services: [],
  },
];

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

  // 6. Реальные организации
  for (const o of realOrgs) {
    const type = await prisma.orgType.findUnique({ where: { slug: o.typeSlug } });
    const city = await prisma.city.findUnique({ where: { slug: o.citySlug } });
    if (!type || !city) {
      console.warn(`Skipping ${o.name}: type or city not found`);
      continue;
    }

    const org = await prisma.organization.upsert({
      where: { slug: o.slug },
      update: {
        name: o.name,
        typeId: type.id,
        cityId: city.id,
        description: o.description ?? null,
        phone: o.phone ?? null,
        email: o.email ?? null,
        website: o.website ?? null,
        yandexUrl: o.yandexUrl ?? null,
        sourceInfo: o.sourceInfo ?? null,
        lastCheckedAt: new Date(),
        status: "PUBLISHED",
      },
      create: {
        name: o.name,
        slug: o.slug,
        typeId: type.id,
        cityId: city.id,
        description: o.description ?? null,
        phone: o.phone ?? null,
        email: o.email ?? null,
        website: o.website ?? null,
        yandexUrl: o.yandexUrl ?? null,
        sourceInfo: o.sourceInfo ?? null,
        lastCheckedAt: new Date(),
        status: "PUBLISHED",
        branches: {
          create: o.branches.map((b) => ({
            address: b.address,
            phone: b.phone ?? null,
            schedule: b.schedule ?? null,
            isMain: b.isMain ?? false,
          })),
        },
      },
    });

    for (const s of o.specializations ?? []) {
      const spec = await prisma.specialization.findUnique({ where: { slug: s } });
      if (spec) {
        await prisma.organizationSpecialization.createMany({
          data: [{ organizationId: org.id, specializationId: spec.id }],
          skipDuplicates: true,
        });
      }
    }

    for (const s of o.services ?? []) {
      const serv = await prisma.service.findUnique({ where: { slug: s } });
      if (serv) {
        await prisma.organizationService.createMany({
          data: [{ organizationId: org.id, serviceId: serv.id }],
          skipDuplicates: true,
        });
      }
    }
  }

  console.log("Seed completed");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });