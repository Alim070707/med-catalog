-- Добавляем второй филиал к «Городской поликлинике № 1» (ул. Будаева, 13)
INSERT INTO "Branch" ("organizationId", address, phone, schedule, "isMain", "createdAt", "updatedAt")
SELECT
  o.id,
  'г. Нальчик, ул. Будаева, 13',
  '+7 (8662) 73-53-54',
  'Пн–Сб 07:00–19:00, Вс выходной',
  false,
  NOW(),
  NOW()
FROM "Organization" o
WHERE o.slug = 'gorodskaya-poliklinika-1'
  AND NOT EXISTS (
    SELECT 1 FROM "Branch" b
    WHERE b."organizationId" = o.id
      AND b.address = 'г. Нальчик, ул. Будаева, 13'
  );