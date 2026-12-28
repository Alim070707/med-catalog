-- 1. Организация
INSERT INTO "Organization" (name, slug, "typeId", "cityId", description, phone, website, "yandexUrl", "sourceInfo", "lastCheckedAt", status, "createdAt", "updatedAt")
SELECT
  'Центральная поликлиника',
  'tsentralnaya-poliklinika',
  (SELECT id FROM "OrgType" WHERE slug = 'poliklinika'),
  (SELECT id FROM "City" WHERE slug = 'nalchik'),
  'Многопрофильная поликлиника в Нальчике.',
  '+7 (938) 916-99-99',
  'https://centralclinic.ru',
  'https://yandex.ru/maps/?text=Нальчик, ул. Толстого, 142',
  'Яндекс Карты',
  NOW(),
  'PUBLISHED',
  NOW(),
  NOW()
WHERE NOT EXISTS (SELECT 1 FROM "Organization" WHERE slug = 'tsentralnaya-poliklinika');

-- 2. Специализации (Терапия)
INSERT INTO "OrganizationSpecialization" ("organizationId", "specializationId")
SELECT o.id, s.id
FROM "Organization" o, "Specialization" s
WHERE o.slug = 'tsentralnaya-poliklinika'
  AND s.slug = 'terapiya'
ON CONFLICT DO NOTHING;

-- 3. Филиал
INSERT INTO "Branch" ("organizationId", address, phone, schedule, "isMain", "createdAt", "updatedAt")
SELECT
  o.id,
  'г. Нальчик, ул. Толстого, 142',
  '+7 (938) 916-99-99',
  'Пн–Вс 07:00–22:00',
  true,
  NOW(),
  NOW()
FROM "Organization" o
WHERE o.slug = 'tsentralnaya-poliklinika'
  AND NOT EXISTS (SELECT 1 FROM "Branch" b WHERE b."organizationId" = o.id);