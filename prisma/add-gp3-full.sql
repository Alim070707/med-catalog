-- 1. Удаляем старую ошибочную запись (если она есть)
DELETE FROM "Organization"
WHERE slug = 'gbuz-gorodskaya-poliklinika-3-filial';

-- 2. Создаём основную организацию «Городская поликлиника № 3»
INSERT INTO "Organization" (name, slug, "typeId", "cityId", description, phone, website, "yandexUrl", "sourceInfo", "lastCheckedAt", status, "createdAt", "updatedAt")
SELECT
  'Городская поликлиника № 3',
  'gorodskaya-poliklinika-3',
  (SELECT id FROM "OrgType" WHERE slug = 'poliklinika'),
  (SELECT id FROM "City" WHERE slug = 'nalchik'),
  'Городская поликлиника № 3 в Нальчике.',
  '+7 (8662) 77-71-77',
  'https://gp3-kbr.ru',
  'https://yandex.ru/maps/?text=Нальчик, ул. Захарова, 83',
  'Яндекс Карты',
  NOW(),
  'PUBLISHED',
  NOW(),
  NOW()
WHERE NOT EXISTS (SELECT 1 FROM "Organization" WHERE slug = 'gorodskaya-poliklinika-3');

-- 3. Специализация (Терапия)
INSERT INTO "OrganizationSpecialization" ("organizationId", "specializationId")
SELECT o.id, s.id
FROM "Organization" o, "Specialization" s
WHERE o.slug = 'gorodskaya-poliklinika-3'
  AND s.slug = 'terapiya'
ON CONFLICT DO NOTHING;

-- 4. Основной филиал (ул. Захарова, 83)
INSERT INTO "Branch" ("organizationId", address, phone, schedule, "isMain", "createdAt", "updatedAt")
SELECT
  o.id,
  'г. Нальчик, ул. Захарова, 83',
  '+7 (8662) 77-71-77',
  'Пн–Сб 07:00–19:00, Вс выходной',
  true,
  NOW(),
  NOW()
FROM "Organization" o
WHERE o.slug = 'gorodskaya-poliklinika-3'
  AND NOT EXISTS (
    SELECT 1 FROM "Branch" b
    WHERE b."organizationId" = o.id AND b.address = 'г. Нальчик, ул. Захарова, 83'
  );

-- 5. Дополнительный филиал (ул. Мечиева, 207А)
INSERT INTO "Branch" ("organizationId", address, phone, schedule, "isMain", "createdAt", "updatedAt")
SELECT
  o.id,
  'г. Нальчик, ул. Мечиева, 207А',
  '+7 (8662) 49-61-20',
  'Пн–Сб 08:00–19:00, Вс выходной',
  false,
  NOW(),
  NOW()
FROM "Organization" o
WHERE o.slug = 'gorodskaya-poliklinika-3'
  AND NOT EXISTS (
    SELECT 1 FROM "Branch" b
    WHERE b."organizationId" = o.id AND b.address = 'г. Нальчик, ул. Мечиева, 207А'
  );