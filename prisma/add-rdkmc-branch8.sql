-- Добавляем филиал «Амбулатория» к РДКМЦ (с. Адиюх, ул. Бадыноко, 21)
INSERT INTO "Branch" ("organizationId", address, phone, schedule, "isMain", "createdAt", "updatedAt")
SELECT
  o.id,
  'с. Адиюх, ул. Бадыноко, 21',
  '122',
  'Пн–Сб 08:00–18:00, Вс выходной',
  false,
  NOW(),
  NOW()
FROM "Organization" o
WHERE o.slug = 'respublikanskiy-detskiy-klinicheskiy-mnogoprofilnyy-tsentr'
  AND NOT EXISTS (
    SELECT 1 FROM "Branch" b
    WHERE b."organizationId" = o.id
      AND b.address = 'с. Адиюх, ул. Бадыноко, 21'
  );