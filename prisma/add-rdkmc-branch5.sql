-- Добавляем пятый филиал к РДКМЦ (ул. Иванова, 73)
INSERT INTO "Branch" ("organizationId", address, phone, schedule, "isMain", "createdAt", "updatedAt")
SELECT
  o.id,
  'г. Нальчик, ул. Иванова, 73',
  '+7 (8662) 42-32-56',
  'Пн–Вс 08:00–17:00',
  false,
  NOW(),
  NOW()
FROM "Organization" o
WHERE o.slug = 'respublikanskiy-detskiy-klinicheskiy-mnogoprofilnyy-tsentr'
  AND NOT EXISTS (
    SELECT 1 FROM "Branch" b
    WHERE b."organizationId" = o.id
      AND b.address = 'г. Нальчик, ул. Иванова, 73'
  );