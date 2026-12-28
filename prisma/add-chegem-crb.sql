-- 1. Организация
INSERT INTO "Organization" (name, slug, "typeId", "cityId", description, phone, website, "yandexUrl", "sourceInfo", "lastCheckedAt", status, "createdAt", "updatedAt")
SELECT
  'Центральная районная больница имени А.А. Хацукова',
  'tsentralnaya-rayonnaya-bolnitsa-imeni-khatsukova',
  (SELECT id FROM "OrgType" WHERE slug = 'bolnitsa'),
  (SELECT id FROM "City" WHERE slug = 'chegem'),
  'Центральная районная больница имени А.А. Хацукова в Чегеме.',
  '+7 (86630) 4-12-44',
  'https://chegemcrb.ru',
  'https://yandex.ru/maps/?text=Чегем, ул. Героя России А.С. Кярова, 62',
  'Яндекс Карты',
  NOW(),
  'PUBLISHED',
  NOW(),
  NOW()
WHERE NOT EXISTS (SELECT 1 FROM "Organization" WHERE slug = 'tsentralnaya-rayonnaya-bolnitsa-imeni-khatsukova');

-- 2. Специализации (Терапия, Хирургия, Педиатрия)
INSERT INTO "OrganizationSpecialization" ("organizationId", "specializationId")
SELECT o.id, s.id
FROM "Organization" o, "Specialization" s
WHERE o.slug = 'tsentralnaya-rayonnaya-bolnitsa-imeni-khatsukova'
  AND s.slug IN ('terapiya', 'khirurgiya', 'pediatriya')
ON CONFLICT DO NOTHING;

-- 3. Филиал
INSERT INTO "Branch" ("organizationId", address, phone, schedule, "isMain", "createdAt", "updatedAt")
SELECT
  o.id,
  'г. Чегем, ул. Героя России А.С. Кярова, 62',
  '+7 (86630) 4-12-44',
  'Пн–Пт 08:00–18:00, Сб 08:00–16:00, Вс выходной',
  true,
  NOW(),
  NOW()
FROM "Organization" o
WHERE o.slug = 'tsentralnaya-rayonnaya-bolnitsa-imeni-khatsukova'
  AND NOT EXISTS (
    SELECT 1 FROM "Branch" b
    WHERE b."organizationId" = o.id
      AND b.address = 'г. Чегем, ул. Героя России А.С. Кярова, 62'
  );