-- 1. Организация
INSERT INTO "Organization" (name, slug, "typeId", "cityId", description, phone, website, "yandexUrl", "sourceInfo", "lastCheckedAt", status, "createdAt", "updatedAt")
SELECT
  'Республиканская клиническая больница',
  'respublikanskaya-klinicheskaya-bolnitsa',
  (SELECT id FROM "OrgType" WHERE slug = 'bolnitsa'),
  (SELECT id FROM "City" WHERE slug = 'nalchik'),
  'Крупнейшее многопрофильное медицинское учреждение Кабардино-Балкарской Республики.',
  '+7 (8662) 42-56-22',
  'https://rkbkbr.ru',
  'https://yandex.ru/maps/?text=Нальчик, ул. Ногмова, 91',
  'Яндекс Карты',
  NOW(),
  'PUBLISHED',
  NOW(),
  NOW()
WHERE NOT EXISTS (SELECT 1 FROM "Organization" WHERE slug = 'respublikanskaya-klinicheskaya-bolnitsa');

-- 2. Специализации (Терапия, Кардиология, Хирургия)
INSERT INTO "OrganizationSpecialization" ("organizationId", "specializationId")
SELECT o.id, s.id
FROM "Organization" o, "Specialization" s
WHERE o.slug = 'respublikanskaya-klinicheskaya-bolnitsa'
  AND s.slug IN ('terapiya', 'kardiologiya', 'khirurgiya')
ON CONFLICT DO NOTHING;

-- 3. Филиал
INSERT INTO "Branch" ("organizationId", address, phone, schedule, "isMain", "createdAt", "updatedAt")
SELECT
  o.id,
  'г. Нальчик, ул. Ногмова, 91',
  '+7 (8662) 42-56-22',
  'Круглосуточно',
  true,
  NOW(),
  NOW()
FROM "Organization" o
WHERE o.slug = 'respublikanskaya-klinicheskaya-bolnitsa'
  AND NOT EXISTS (
    SELECT 1 FROM "Branch" b
    WHERE b."organizationId" = o.id AND b.address = 'г. Нальчик, ул. Ногмова, 91'
  );