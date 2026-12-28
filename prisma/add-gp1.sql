-- 1. Организация
INSERT INTO "Organization" (name, slug, "typeId", "cityId", description, phone, website, "yandexUrl", "sourceInfo", "lastCheckedAt", status, "createdAt", "updatedAt")
SELECT
  'Городская поликлиника № 1',
  'gorodskaya-poliklinika-1',
  (SELECT id FROM "OrgType" WHERE slug = 'poliklinika'),
  (SELECT id FROM "City" WHERE slug = 'nalchik'),
  'Городская поликлиника № 1 в Нальчике.',
  '+7 (8662) 42-22-62',
  'https://gp1-kbr.ru',
  'https://yandex.ru/maps/?text=Нальчик, ул. Хуранова, 11',
  'Яндекс Карты',
  NOW(),
  'PUBLISHED',
  NOW(),
  NOW()
WHERE NOT EXISTS (SELECT 1 FROM "Organization" WHERE slug = 'gorodskaya-poliklinika-1');

-- 2. Специализации (Терапия)
INSERT INTO "OrganizationSpecialization" ("organizationId", "specializationId")
SELECT o.id, s.id
FROM "Organization" o, "Specialization" s
WHERE o.slug = 'gorodskaya-poliklinika-1'
  AND s.slug = 'terapiya'
ON CONFLICT DO NOTHING;

-- 3. Филиал
INSERT INTO "Branch" ("organizationId", address, phone, schedule, "isMain", "createdAt", "updatedAt")
SELECT
  o.id,
  'г. Нальчик, ул. Хуранова, 11',
  '+7 (8662) 42-22-62',
  'Пн–Вс 08:00–20:00',
  true,
  NOW(),
  NOW()
FROM "Organization" o
WHERE o.slug = 'gorodskaya-poliklinika-1'
  AND NOT EXISTS (SELECT 1 FROM "Branch" b WHERE b."organizationId" = o.id);