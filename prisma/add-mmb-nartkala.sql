-- 1. Организация
INSERT INTO "Organization" (name, slug, "typeId", "cityId", description, phone, website, "yandexUrl", "sourceInfo", "lastCheckedAt", status, "createdAt", "updatedAt")
SELECT
  'ГБУЗ ММБ Урванское подразделение, поликлиника № 1',
  'gbuz-mmb-urvanskoe-podrazdelenie-poliklinika-1',
  (SELECT id FROM "OrgType" WHERE slug = 'poliklinika'),
  (SELECT id FROM "City" WHERE slug = 'nartkala'),
  'Урванское подразделение Межрайонной многопрофильной больницы, поликлиника № 1 в Нарткале.',
  NULL,
  'https://nartkala-crb.ru',
  'https://yandex.ru/maps/?text=Нарткала, ул. имени Т.Х. Эркенова, 59',
  'Яндекс Карты',
  NOW(),
  'PUBLISHED',
  NOW(),
  NOW()
WHERE NOT EXISTS (SELECT 1 FROM "Organization" WHERE slug = 'gbuz-mmb-urvanskoe-podrazdelenie-poliklinika-1');

-- 2. Специализации (Терапия)
INSERT INTO "OrganizationSpecialization" ("organizationId", "specializationId")
SELECT o.id, s.id
FROM "Organization" o, "Specialization" s
WHERE o.slug = 'gbuz-mmb-urvanskoe-podrazdelenie-poliklinika-1'
  AND s.slug = 'terapiya'
ON CONFLICT DO NOTHING;

-- 3. Филиал
INSERT INTO "Branch" ("organizationId", address, phone, schedule, "isMain", "createdAt", "updatedAt")
SELECT
  o.id,
  'г. Нарткала, ул. имени Т.Х. Эркенова, 59',
  NULL,
  'Пн–Сб 07:30–20:00, Вс выходной',
  true,
  NOW(),
  NOW()
FROM "Organization" o
WHERE o.slug = 'gbuz-mmb-urvanskoe-podrazdelenie-poliklinika-1'
  AND NOT EXISTS (
    SELECT 1 FROM "Branch" b
    WHERE b."organizationId" = o.id AND b.address = 'г. Нарткала, ул. имени Т.Х. Эркенова, 59'
  );