-- 1. Организация
INSERT INTO "Organization" (name, slug, "typeId", "cityId", description, phone, website, "yandexUrl", "sourceInfo", "lastCheckedAt", status, "createdAt", "updatedAt")
SELECT
  'Республиканский детский клинический многопрофильный центр',
  'respublikanskiy-detskiy-klinicheskiy-mnogoprofilnyy-tsentr',
  (SELECT id FROM "OrgType" WHERE slug = 'bolnitsa'),
  (SELECT id FROM "City" WHERE slug = 'nalchik'),
  'Детский клинический многопрофильный центр в Нальчике. Круглосуточный стационар.',
  '+7 (8662) 73-03-68',
  'https://rdkmckbr.ru',
  'https://yandex.ru/maps/?text=Нальчик, ул. Шогенова, 32/1',
  'Яндекс Карты',
  NOW(),
  'PUBLISHED',
  NOW(),
  NOW()
WHERE NOT EXISTS (SELECT 1 FROM "Organization" WHERE slug = 'respublikanskiy-detskiy-klinicheskiy-mnogoprofilnyy-tsentr');

-- 2. Специализации (Педиатрия + Хирургия)
INSERT INTO "OrganizationSpecialization" ("organizationId", "specializationId")
SELECT o.id, s.id
FROM "Organization" o, "Specialization" s
WHERE o.slug = 'respublikanskiy-detskiy-klinicheskiy-mnogoprofilnyy-tsentr'
  AND s.slug IN ('pediatriya', 'khirurgiya')
ON CONFLICT DO NOTHING;

-- 3. Филиал (адрес, телефон, график)
INSERT INTO "Branch" ("organizationId", address, phone, schedule, "isMain", "createdAt", "updatedAt")
SELECT
  o.id,
  'г. Нальчик, ул. Шогенова, 32/1',
  '+7 (8662) 73-03-68',
  'Круглосуточно',
  true,
  NOW(),
  NOW()
FROM "Organization" o
WHERE o.slug = 'respublikanskiy-detskiy-klinicheskiy-mnogoprofilnyy-tsentr'
  AND NOT EXISTS (SELECT 1 FROM "Branch" b WHERE b."organizationId" = o.id);