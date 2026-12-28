-- 1. Организация
INSERT INTO "Organization" (name, slug, "typeId", "cityId", description, phone, website, "yandexUrl", "sourceInfo", "lastCheckedAt", status, "createdAt", "updatedAt")
SELECT
  'Центральная районная больница г.о. Прохладный и Прохладненского муниципального района',
  'tsentralnaya-rayonnaya-bolnitsa-prokhladny',
  (SELECT id FROM "OrgType" WHERE slug = 'bolnitsa'),
  (SELECT id FROM "City" WHERE slug = 'prokhladny'),
  'Центральная районная больница г.о. Прохладный и Прохладненского муниципального района.',
  '+7 (86631) 4-47-44',
  NULL,
  'https://yandex.ru/maps/?text=Прохладный, ул. Ленина, 113',
  'Яндекс Карты',
  NOW(),
  'PUBLISHED',
  NOW(),
  NOW()
WHERE NOT EXISTS (SELECT 1 FROM "Organization" WHERE slug = 'tsentralnaya-rayonnaya-bolnitsa-prokhladny');

-- 2. Специализации (Терапия, Хирургия)
INSERT INTO "OrganizationSpecialization" ("organizationId", "specializationId")
SELECT o.id, s.id
FROM "Organization" o, "Specialization" s
WHERE o.slug = 'tsentralnaya-rayonnaya-bolnitsa-prokhladny'
  AND s.slug IN ('terapiya', 'khirurgiya')
ON CONFLICT DO NOTHING;

-- 3. Филиал
INSERT INTO "Branch" ("organizationId", address, phone, schedule, "isMain", "createdAt", "updatedAt")
SELECT
  o.id,
  'г. Прохладный, ул. Ленина, 113',
  '+7 (86631) 4-47-44',
  'Пн–Сб 07:00–19:00, Вс выходной',
  true,
  NOW(),
  NOW()
FROM "Organization" o
WHERE o.slug = 'tsentralnaya-rayonnaya-bolnitsa-prokhladny'
  AND NOT EXISTS (
    SELECT 1 FROM "Branch" b
    WHERE b."organizationId" = o.id AND b.address = 'г. Прохладный, ул. Ленина, 113'
  );