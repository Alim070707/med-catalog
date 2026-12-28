-- 1. Организация
INSERT INTO "Organization" (name, slug, "typeId", "cityId", description, phone, website, "yandexUrl", "sourceInfo", "lastCheckedAt", status, "createdAt", "updatedAt")
SELECT
  'Районная поликлиника',
  'rayonnaya-poliklinika-maysky',
  (SELECT id FROM "OrgType" WHERE slug = 'poliklinika'),
  (SELECT id FROM "City" WHERE slug = 'maysky'),
  'Районная поликлиника в Майском.',
  '+7 (86633) 2-39-80',
  'https://mayrb.ru',
  'https://yandex.ru/maps/?text=Майский, ул. Ленина, 7',
  'Яндекс Карты',
  NOW(),
  'PUBLISHED',
  NOW(),
  NOW()
WHERE NOT EXISTS (SELECT 1 FROM "Organization" WHERE slug = 'rayonnaya-poliklinika-maysky');

-- 2. Специализации (Терапия)
INSERT INTO "OrganizationSpecialization" ("organizationId", "specializationId")
SELECT o.id, s.id
FROM "Organization" o, "Specialization" s
WHERE o.slug = 'rayonnaya-poliklinika-maysky'
  AND s.slug = 'terapiya'
ON CONFLICT DO NOTHING;

-- 3. Филиал
INSERT INTO "Branch" ("organizationId", address, phone, schedule, "isMain", "createdAt", "updatedAt")
SELECT
  o.id,
  'г. Майский, ул. Ленина, 7',
  '+7 (86633) 2-39-80',
  'Пн–Пт 07:00–19:00, Сб 07:00–17:00, Вс выходной',
  true,
  NOW(),
  NOW()
FROM "Organization" o
WHERE o.slug = 'rayonnaya-poliklinika-maysky'
  AND NOT EXISTS (
    SELECT 1 FROM "Branch" b
    WHERE b."organizationId" = o.id AND b.address = 'г. Майский, ул. Ленина, 7'
  );