-- 1. Делаем детскую поликлинику не основным филиалом
UPDATE "Branch"
SET "isMain" = false, "updatedAt" = NOW()
WHERE "organizationId" = (SELECT id FROM "Organization" WHERE slug = 'tsentralnaya-rayonnaya-bolnitsa-elbrusskogo-rayona');

-- 2. Добавляем основной стационар (ул. Гызыева, 16)
INSERT INTO "Branch" ("organizationId", address, phone, schedule, "isMain", "createdAt", "updatedAt")
SELECT
  o.id,
  'г. Тырныауз, ул. Гызыева, 16',
  '+7 (86638) 4-24-83',
  'Круглосуточно',
  true,
  NOW(),
  NOW()
FROM "Organization" o
WHERE o.slug = 'tsentralnaya-rayonnaya-bolnitsa-elbrusskogo-rayona'
  AND NOT EXISTS (
    SELECT 1 FROM "Branch" b
    WHERE b."organizationId" = o.id
      AND b.address = 'г. Тырныауз, ул. Гызыева, 16'
  );

-- 3. Обновляем телефон организации на основной (стационар)
UPDATE "Organization"
SET phone = '+7 (86638) 4-24-83', "updatedAt" = NOW()
WHERE slug = 'tsentralnaya-rayonnaya-bolnitsa-elbrusskogo-rayona';