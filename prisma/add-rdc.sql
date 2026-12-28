-- 1. Организация
INSERT INTO "Organization" (name, slug, "typeId", "cityId", description, phone, "yandexUrl", "sourceInfo", "lastCheckedAt", status, "createdAt", "updatedAt")
SELECT
  'Республиканский диагностический центр',
  'respublikanskiy-diagnosticheskiy-tsentr',
  (SELECT id FROM "OrgType" WHERE slug = 'diagnosticheskiy-tsentr'),
  (SELECT id FROM "City" WHERE slug = 'nalchik'),
  'Республиканский диагностический центр в Нальчике.',
  '+7 (8662) 42-14-35',
  'https://yandex.ru/maps/?text=Нальчик, ул. Пирогова, 4',
  'Яндекс Карты',
  NOW(),
  'PUBLISHED',
  NOW(),
  NOW()
WHERE NOT EXISTS (SELECT 1 FROM "Organization" WHERE slug = 'respublikanskiy-diagnosticheskiy-tsentr');

-- 2. Специализации (Терапия)
INSERT INTO "OrganizationSpecialization" ("organizationId", "specializationId")
SELECT o.id, s.id
FROM "Organization" o, "Specialization" s
WHERE o.slug = 'respublikanskiy-diagnosticheskiy-tsentr'
  AND s.slug = 'terapiya'
ON CONFLICT DO NOTHING;

-- 3. Филиал
INSERT INTO "Branch" ("organizationId", address, phone, schedule, "isMain", "createdAt", "updatedAt")
SELECT
  o.id,
  'г. Нальчик, ул. Пирогова, 4',
  '+7 (8662) 42-14-35',
  'Пн–Пт 08:00–17:00, Сб 08:00–13:30, Вс выходной',
  true,
  NOW(),
  NOW()
FROM "Organization" o
WHERE o.slug = 'respublikanskiy-diagnosticheskiy-tsentr'
  AND NOT EXISTS (
    SELECT 1 FROM "Branch" b
    WHERE b."organizationId" = o.id AND b.address = 'г. Нальчик, ул. Пирогова, 4'
  );