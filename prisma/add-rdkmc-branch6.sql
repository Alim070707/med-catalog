-- Добавляем шестой филиал к РДКМЦ (МСКТ, ул. Шогенова, 30В)
INSERT INTO "Branch" ("organizationId", address, phone, schedule, "isMain", "createdAt", "updatedAt")
SELECT
  o.id,
  'г. Нальчик, ул. Шогенова, 30В',
  '+7 (8662) 42-32-56',
  'Пн–Сб 08:00–18:15, Вс выходной',
  false,
  NOW(),
  NOW()
FROM "Organization" o
WHERE o.slug = 'respublikanskiy-detskiy-klinicheskiy-mnogoprofilnyy-tsentr'
  AND NOT EXISTS (
    SELECT 1 FROM "Branch" b
    WHERE b."organizationId" = o.id
      AND b.address = 'г. Нальчик, ул. Шогенова, 30В'
  );