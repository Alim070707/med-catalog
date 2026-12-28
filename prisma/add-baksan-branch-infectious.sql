-- Добавляем филиал «Инфекционное отделение» к Баксанской ЦРБ
INSERT INTO "Branch" ("organizationId", address, phone, schedule, "isMain", "createdAt", "updatedAt")
SELECT
  o.id,
  'г. Баксан, ул. Толстого, 13А (инфекционное отделение)',
  '+7 (86634) 4-17-25',
  'Круглосуточно',
  false,
  NOW(),
  NOW()
FROM "Organization" o
WHERE o.slug = 'baksanskaya-tsentralnaya-rayonnaya-bolnitsa'
  AND NOT EXISTS (
    SELECT 1 FROM "Branch" b
    WHERE b."organizationId" = o.id
      AND b.address = 'г. Баксан, ул. Толстого, 13А (инфекционное отделение)'
  );