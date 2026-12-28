-- 1. Организация
INSERT INTO "Organization" (name, slug, "typeId", "cityId", description, phone, "yandexUrl", "sourceInfo", "lastCheckedAt", status, "createdAt", "updatedAt")
SELECT
  'Центральная районная больница, Терская поликлиника',
  'terek-crb-polyclinic',
  (SELECT id FROM "OrgType" WHERE slug = 'bolnitsa'),
  (SELECT id FROM "City" WHERE slug = 'terek'),
  'Центральная районная больница и поликлиника в Тереке.',
  '+7 (86632) 4-11-03',
  'https://yandex.ru/maps/?text=Терек, ул. Фанзиева, 10',
  'Яндекс Карты',
  NOW(),
  'PUBLISHED',
  NOW(),
  NOW()
WHERE NOT EXISTS (SELECT 1 FROM "Organization" WHERE slug = 'terek-crb-polyclinic');

-- 2. Специализации (Терапия, Хирургия)
INSERT INTO "OrganizationSpecialization" ("organizationId", "specializationId")
SELECT o.id, s.id
FROM "Organization" o, "Specialization" s
WHERE o.slug = 'terek-crb-polyclinic'
  AND s.slug IN ('terapiya', 'khirurgiya')
ON CONFLICT DO NOTHING;

-- 3. Филиал
INSERT INTO "Branch" ("organizationId", address, phone, schedule, "isMain", "createdAt", "updatedAt")
SELECT
  o.id,
  'г. Терек, ул. Фанзиева, 10 (Терская поликлиника)',
  '+7 (86632) 4-11-03',
  'Пн–Пт 08:00–20:00, Сб 08:00–18:00, Вс выходной',
  true,
  NOW(),
  NOW()
FROM "Organization" o
WHERE o.slug = 'terek-crb-polyclinic'
  AND NOT EXISTS (
    SELECT 1 FROM "Branch" b
    WHERE b."organizationId" = o.id AND b.address = 'г. Терек, ул. Фанзиева, 10 (Терская поликлиника)'
  );