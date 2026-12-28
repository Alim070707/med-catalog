-- Добавляем Поликлиническое отделение № 3 к РДКМЦ (ул. Шогенова, 2)
INSERT INTO "Branch" ("organizationId", address, phone, schedule, "isMain", "createdAt", "updatedAt")
SELECT
  o.id,
  'г. Нальчик, ул. Шогенова, 2 (Поликлиническое отделение № 3)',
  '122',
  'Пн–Пт 07:00–19:00, Сб 07:00–17:00, Вс выходной',
  false,
  NOW(),
  NOW()
FROM "Organization" o
WHERE o.slug = 'respublikanskiy-detskiy-klinicheskiy-mnogoprofilnyy-tsentr'
  AND NOT EXISTS (
    SELECT 1 FROM "Branch" b
    WHERE b."organizationId" = o.id
      AND b.address = 'г. Нальчик, ул. Шогенова, 2 (Поликлиническое отделение № 3)'
  );