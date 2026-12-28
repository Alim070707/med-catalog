-- Добавляем третий филиал к РДКМЦ (ул. Хмельницкого, 31)
INSERT INTO "Branch" ("organizationId", address, phone, schedule, "isMain", "createdAt", "updatedAt")
SELECT
  o.id,
  'г. Нальчик, ул. Хмельницкого, 31',
  '122, +7 (8662) 42-32-56, +7 (8662) 91-32-30',
  'Пн–Сб 07:00–19:00, Вс выходной',
  false,
  NOW(),
  NOW()
FROM "Organization" o
WHERE o.slug = 'respublikanskiy-detskiy-klinicheskiy-mnogoprofilnyy-tsentr'
  AND NOT EXISTS (
    SELECT 1 FROM "Branch" b
    WHERE b."organizationId" = o.id
      AND b.address = 'г. Нальчик, ул. Хмельницкого, 31'
  );