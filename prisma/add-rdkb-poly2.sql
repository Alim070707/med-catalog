-- 1. Организация
INSERT INTO "Organization" (name, slug, "typeId", "cityId", description, phone, "yandexUrl", "sourceInfo", "lastCheckedAt", status, "createdAt", "updatedAt")
SELECT
  'Республиканская детская клиническая больница, поликлиническое отделение № 2',
  'respublikanskaya-detskaya-klinicheskaya-bolnitsa-poliklinicheskoe-otdelenie-2',
  (SELECT id FROM "OrgType" WHERE slug = 'poliklinika'),
  (SELECT id FROM "City" WHERE slug = 'nalchik'),
  'Детское поликлиническое отделение Республиканской детской клинической больницы.',
  '+7 (8662) 96-04-63',
  'https://yandex.ru/maps/?text=Нальчик, ул. Мусукаева, 12',
  'Яндекс Карты',
  NOW(),
  'PUBLISHED',
  NOW(),
  NOW()
WHERE NOT EXISTS (SELECT 1 FROM "Organization" WHERE slug = 'respublikanskaya-detskaya-klinicheskaya-bolnitsa-poliklinicheskoe-otdelenie-2');

-- 2. Специализация (Педиатрия)
INSERT INTO "OrganizationSpecialization" ("organizationId", "specializationId")
SELECT o.id, s.id
FROM "Organization" o, "Specialization" s
WHERE o.slug = 'respublikanskaya-detskaya-klinicheskaya-bolnitsa-poliklinicheskoe-otdelenie-2'
  AND s.slug = 'pediatriya'
ON CONFLICT DO NOTHING;

-- 3. Филиал
INSERT INTO "Branch" ("organizationId", address, phone, schedule, "isMain", "createdAt", "updatedAt")
SELECT
  o.id,
  'г. Нальчик, ул. Мусукаева, 12',
  '+7 (8662) 96-04-63',
  'Пн–Пт 07:00–18:00, Сб 07:00–17:00, Вс выходной',
  true,
  NOW(),
  NOW()
FROM "Organization" o
WHERE o.slug = 'respublikanskaya-detskaya-klinicheskaya-bolnitsa-poliklinicheskoe-otdelenie-2'
  AND NOT EXISTS (SELECT 1 FROM "Branch" b WHERE b."organizationId" = o.id);