-- 1. Организация
INSERT INTO "Organization" (name, slug, "typeId", "cityId", description, phone, "yandexUrl", "sourceInfo", "lastCheckedAt", status, "createdAt", "updatedAt")
SELECT 
  'Детское поликлиническое отделение № 1',
  'detskoe-poliklinicheskoe-otdelenie-1',
  (SELECT id FROM "OrgType" WHERE slug = 'poliklinika'),
  (SELECT id FROM "City" WHERE slug = 'nalchik'),
  'Детское поликлиническое отделение в Нальчике.',
  '+7 (8662) 42-63-33',
  'https://yandex.ru/maps/?text=Нальчик, ул. Головко, 18',
  'Яндекс Карты',
  NOW(),
  'PUBLISHED',
  NOW(),
  NOW()
WHERE NOT EXISTS (SELECT 1 FROM "Organization" WHERE slug = 'detskoe-poliklinicheskoe-otdelenie-1');

-- 2. Специализация (Педиатрия)
INSERT INTO "OrganizationSpecialization" ("organizationId", "specializationId")
SELECT o.id, s.id
FROM "Organization" o, "Specialization" s
WHERE o.slug = 'detskoe-poliklinicheskoe-otdelenie-1' AND s.slug = 'pediatriya'
ON CONFLICT DO NOTHING;

-- 3. Филиал (адрес, телефон, график)
INSERT INTO "Branch" ("organizationId", address, phone, schedule, "isMain", "createdAt", "updatedAt")
SELECT o.id, 'г. Нальчик, ул. Головко, 18', '+7 (8662) 42-63-33, +7 (8662) 42-32-56', 'Пн–Пт 07:00–19:00, Сб 07:00–18:00, Вс выходной', true, NOW(), NOW()
FROM "Organization" o
WHERE o.slug = 'detskoe-poliklinicheskoe-otdelenie-1'
  AND NOT EXISTS (SELECT 1 FROM "Branch" b WHERE b."organizationId" = o.id);