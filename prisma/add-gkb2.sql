-- 1. Организация
INSERT INTO "Organization" (name, slug, "typeId", "cityId", description, phone, website, "yandexUrl", "sourceInfo", "lastCheckedAt", status, "createdAt", "updatedAt")
SELECT
  'Городская клиническая больница № 2',
  'gorodskaya-klinicheskaya-bolnitsa-2',
  (SELECT id FROM "OrgType" WHERE slug = 'bolnitsa'),
  (SELECT id FROM "City" WHERE slug = 'nalchik'),
  'Городская клиническая больница № 2 в Нальчике (с. Хасанья).',
  '+7 (8662) 40-64-42',
  'https://gkb2-kbr.ru',
  'https://yandex.ru/maps/?text=Нальчик, село Хасанья, ул. Аттоева, 1А',
  'Яндекс Карты',
  NOW(),
  'PUBLISHED',
  NOW(),
  NOW()
WHERE NOT EXISTS (SELECT 1 FROM "Organization" WHERE slug = 'gorodskaya-klinicheskaya-bolnitsa-2');

-- 2. Специализации (Терапия, Хирургия)
INSERT INTO "OrganizationSpecialization" ("organizationId", "specializationId")
SELECT o.id, s.id
FROM "Organization" o, "Specialization" s
WHERE o.slug = 'gorodskaya-klinicheskaya-bolnitsa-2'
  AND s.slug IN ('terapiya', 'khirurgiya')
ON CONFLICT DO NOTHING;

-- 3. Филиал
INSERT INTO "Branch" ("organizationId", address, phone, schedule, "isMain", "createdAt", "updatedAt")
SELECT
  o.id,
  'с. Хасанья, ул. Аттоева, 1А',
  '+7 (8662) 40-64-42',
  'Пн–Пт 09:00–16:00, Сб 09:00–14:00, Вс выходной',
  true,
  NOW(),
  NOW()
FROM "Organization" o
WHERE o.slug = 'gorodskaya-klinicheskaya-bolnitsa-2'
  AND NOT EXISTS (
    SELECT 1 FROM "Branch" b
    WHERE b."organizationId" = o.id AND b.address = 'с. Хасанья, ул. Аттоева, 1А'
  );