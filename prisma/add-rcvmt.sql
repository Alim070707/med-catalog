-- 1. Организация
INSERT INTO "Organization" (name, slug, "typeId", "cityId", description, phone, website, "yandexUrl", "sourceInfo", "lastCheckedAt", status, "createdAt", "updatedAt")
SELECT
  'Республиканский клинический многопрофильный центр высоких медицинских технологий, подразделение № 1',
  'respublikanskiy-klinicheskiy-mnogoprofilnyy-tsentr-vysokikh-meditsinskikh-tekhnologiy-1',
  (SELECT id FROM "OrgType" WHERE slug = 'bolnitsa'),
  (SELECT id FROM "City" WHERE slug = 'nalchik'),
  'Республиканский клинический многопрофильный центр высоких медицинских технологий в Нальчике.',
  '+7 (8662) 42-34-70',
  'https://rcvmt.ru',
  'https://yandex.ru/maps/?text=Нальчик, ул. Головко, 7Д',
  'Яндекс Карты',
  NOW(),
  'PUBLISHED',
  NOW(),
  NOW()
WHERE NOT EXISTS (SELECT 1 FROM "Organization" WHERE slug = 'respublikanskiy-klinicheskiy-mnogoprofilnyy-tsentr-vysokikh-meditsinskikh-tekhnologiy-1');

-- 2. Специализации (Терапия, Кардиология, Хирургия)
INSERT INTO "OrganizationSpecialization" ("organizationId", "specializationId")
SELECT o.id, s.id
FROM "Organization" o, "Specialization" s
WHERE o.slug = 'respublikanskiy-klinicheskiy-mnogoprofilnyy-tsentr-vysokikh-meditsinskikh-tekhnologiy-1'
  AND s.slug IN ('terapiya', 'kardiologiya', 'khirurgiya')
ON CONFLICT DO NOTHING;

-- 3. Филиал
INSERT INTO "Branch" ("organizationId", address, phone, schedule, "isMain", "createdAt", "updatedAt")
SELECT
  o.id,
  'г. Нальчик, ул. Головко, 7Д',
  '+7 (8662) 42-34-70',
  'Круглосуточно',
  true,
  NOW(),
  NOW()
FROM "Organization" o
WHERE o.slug = 'respublikanskiy-klinicheskiy-mnogoprofilnyy-tsentr-vysokikh-meditsinskikh-tekhnologiy-1'
  AND NOT EXISTS (
    SELECT 1 FROM "Branch" b
    WHERE b."organizationId" = o.id AND b.address = 'г. Нальчик, ул. Головко, 7Д'
  );