-- 1. Организация (создаём или обновляем основную)
INSERT INTO "Organization" (name, slug, "typeId", "cityId", description, phone, website, "yandexUrl", "sourceInfo", "lastCheckedAt", status, "createdAt", "updatedAt")
SELECT
  'Баксанская центральная районная больница',
  'baksanskaya-tsentralnaya-rayonnaya-bolnitsa',
  (SELECT id FROM "OrgType" WHERE slug = 'bolnitsa'),
  (SELECT id FROM "City" WHERE slug = 'baksan'),
  'Центральная районная больница в Баксане.',
  '+7 (86634) 4-26-00',
  'https://crbbaksan.com',
  'https://yandex.ru/maps/?text=Баксан, ул. Толстого, 13',
  'Яндекс Карты',
  NOW(),
  'PUBLISHED',
  NOW(),
  NOW()
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name,
  phone = EXCLUDED.phone,
  website = EXCLUDED.website,
  "updatedAt" = NOW();

-- 2. Специализации (Терапия, Хирургия)
INSERT INTO "OrganizationSpecialization" ("organizationId", "specializationId")
SELECT o.id, s.id
FROM "Organization" o, "Specialization" s
WHERE o.slug = 'baksanskaya-tsentralnaya-rayonnaya-bolnitsa'
  AND s.slug IN ('terapiya', 'khirurgiya')
ON CONFLICT DO NOTHING;

-- 3. Основной филиал (больница)
INSERT INTO "Branch" ("organizationId", address, phone, schedule, "isMain", "createdAt", "updatedAt")
SELECT
  o.id,
  'г. Баксан, ул. Толстого, 13',
  '+7 (86634) 4-26-00',
  'Пн–Пт 08:00–17:00, Сб 08:00–13:00, Вс выходной',
  true,
  NOW(),
  NOW()
FROM "Organization" o
WHERE o.slug = 'baksanskaya-tsentralnaya-rayonnaya-bolnitsa'
  AND NOT EXISTS (
    SELECT 1 FROM "Branch" b
    WHERE b."organizationId" = o.id
      AND b.address = 'г. Баксан, ул. Толстого, 13'
  );