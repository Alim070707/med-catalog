-- 1. Организация
INSERT INTO "Organization" (name, slug, "typeId", "cityId", description, phone, website, "yandexUrl", "sourceInfo", "lastCheckedAt", status, "createdAt", "updatedAt")
SELECT
  'ГБУЗ Городская поликлиника № 3, филиал',
  'gbuz-gorodskaya-poliklinika-3-filial',
  (SELECT id FROM "OrgType" WHERE slug = 'poliklinika'),
  (SELECT id FROM "City" WHERE slug = 'nalchik'),
  'Филиал ГБУЗ «Городская поликлиника № 3» в Нальчике.',
  '+7 (8662) 49-61-20',
  'https://gp3-kbr.ru',
  'https://yandex.ru/maps/?text=Нальчик, ул. Мечиева, 207А',
  'Яндекс Карты',
  NOW(),
  'PUBLISHED',
  NOW(),
  NOW()
WHERE NOT EXISTS (SELECT 1 FROM "Organization" WHERE slug = 'gbuz-gorodskaya-poliklinika-3-filial');

-- 2. Специализации (Терапия)
INSERT INTO "OrganizationSpecialization" ("organizationId", "specializationId")
SELECT o.id, s.id
FROM "Organization" o, "Specialization" s
WHERE o.slug = 'gbuz-gorodskaya-poliklinika-3-filial'
  AND s.slug = 'terapiya'
ON CONFLICT DO NOTHING;

-- 3. Филиал
INSERT INTO "Branch" ("organizationId", address, phone, schedule, "isMain", "createdAt", "updatedAt")
SELECT
  o.id,
  'г. Нальчик, ул. Мечиева, 207А',
  '+7 (8662) 49-61-20',
  'Пн–Сб 08:00–19:00, Вс выходной',
  true,
  NOW(),
  NOW()
FROM "Organization" o
WHERE o.slug = 'gbuz-gorodskaya-poliklinika-3-filial'
  AND NOT EXISTS (SELECT 1 FROM "Branch" b WHERE b."organizationId" = o.id);