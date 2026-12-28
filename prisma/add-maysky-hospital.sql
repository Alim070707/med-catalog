-- 1. Организация
INSERT INTO "Organization" (name, slug, "typeId", "cityId", description, phone, website, "yandexUrl", "sourceInfo", "lastCheckedAt", status, "createdAt", "updatedAt")
SELECT
  'Майская районная больница',
  'mayskaya-rayonnaya-bolnitsa',
  (SELECT id FROM "OrgType" WHERE slug = 'bolnitsa'),
  (SELECT id FROM "City" WHERE slug = 'maysky'),
  'Майская районная больница в Майском.',
  '+7 (86633) 2-12-55',
  'https://mayrb.ru',
  'https://yandex.ru/maps/?text=Майский, ул. Ленина, 10',
  'Яндекс Карты',
  NOW(),
  'PUBLISHED',
  NOW(),
  NOW()
WHERE NOT EXISTS (SELECT 1 FROM "Organization" WHERE slug = 'mayskaya-rayonnaya-bolnitsa');

-- 2. Специализации (Терапия, Хирургия)
INSERT INTO "OrganizationSpecialization" ("organizationId", "specializationId")
SELECT o.id, s.id
FROM "Organization" o, "Specialization" s
WHERE o.slug = 'mayskaya-rayonnaya-bolnitsa'
  AND s.slug IN ('terapiya', 'khirurgiya')
ON CONFLICT DO NOTHING;

-- 3. Филиал
INSERT INTO "Branch" ("organizationId", address, phone, schedule, "isMain", "createdAt", "updatedAt")
SELECT
  o.id,
  'г. Майский, ул. Ленина, 10',
  '+7 (86633) 2-12-55',
  'Пн–Пт 08:00–18:30, Сб 08:00–16:00, Вс выходной',
  true,
  NOW(),
  NOW()
FROM "Organization" o
WHERE o.slug = 'mayskaya-rayonnaya-bolnitsa'
  AND NOT EXISTS (
    SELECT 1 FROM "Branch" b
    WHERE b."organizationId" = o.id AND b.address = 'г. Майский, ул. Ленина, 10'
  );