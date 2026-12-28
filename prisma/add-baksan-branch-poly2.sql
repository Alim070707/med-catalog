-- Добавляем филиал «Поликлиническое отделение № 2» к Баксанской ЦРБ (с. Дыгулыбгей)
INSERT INTO "Branch" ("organizationId", address, phone, schedule, "isMain", "createdAt", "updatedAt")
SELECT
  o.id,
  'с. Дыгулыбгей, ул. Кокова, 200 (поликлиническое отделение № 2)',
  '+7 (86634) 4-73-23',
  'Пн–Сб 08:00–18:00, Вс выходной',
  false,
  NOW(),
  NOW()
FROM "Organization" o
WHERE o.slug = 'baksanskaya-tsentralnaya-rayonnaya-bolnitsa'
  AND NOT EXISTS (
    SELECT 1 FROM "Branch" b
    WHERE b."organizationId" = o.id
      AND b.address = 'с. Дыгулыбгей, ул. Кокова, 200 (поликлиническое отделение № 2)'
  );