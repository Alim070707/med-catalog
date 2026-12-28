-- Добавляем четвёртый филиал к РДКМЦ (ул. Шогенова, 2)
INSERT INTO "Branch" ("organizationId", address, phone, schedule, "isMain", "createdAt", "updatedAt")
SELECT
  o.id,
  'г. Нальчик, ул. Шогенова, 2',
  NULL,
  'Пн–Пт 07:00–18:00, Сб 07:00–17:00, Вс выходной',
  false,
  NOW(),
  NOW()
FROM "Organization" o
WHERE o.slug = 'respublikanskiy-detskiy-klinicheskiy-mnogoprofilnyy-tsentr'
  AND NOT EXISTS (
    SELECT 1 FROM "Branch" b
    WHERE b."organizationId" = o.id
      AND b.address = 'г. Нальчик, ул. Шогенова, 2'
  );