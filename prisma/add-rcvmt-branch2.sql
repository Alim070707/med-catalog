-- Добавляем подразделение № 2 к РКМЦ ВМТ (ул. Шогенова, 30)
INSERT INTO "Branch" ("organizationId", address, phone, schedule, "isMain", "createdAt", "updatedAt")
SELECT
  o.id,
  'г. Нальчик, ул. Шогенова, 30',
  '+7 (8662) 42-22-78',
  'Круглосуточно',
  false,
  NOW(),
  NOW()
FROM "Organization" o
WHERE o.slug = 'respublikanskiy-klinicheskiy-mnogoprofilnyy-tsentr-vysokikh-meditsinskikh-tekhnologiy-1'
  AND NOT EXISTS (
    SELECT 1 FROM "Branch" b
    WHERE b."organizationId" = o.id
      AND b.address = 'г. Нальчик, ул. Шогенова, 30'
  );