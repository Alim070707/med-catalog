-- Добавляем филиал «Детская поликлиника» к Терской ЦРБ
INSERT INTO "Branch" ("organizationId", address, phone, schedule, "isMain", "createdAt", "updatedAt")
SELECT
  o.id,
  'г. Терек, ул. Канкошева, 6 (Детская поликлиника)',
  '122',
  'Пн–Пт 08:00–18:00, Сб 08:00–12:00, Вс выходной',
  false,
  NOW(),
  NOW()
FROM "Organization" o
WHERE o.slug = 'terek-crb-polyclinic'
  AND NOT EXISTS (
    SELECT 1 FROM "Branch" b
    WHERE b."organizationId" = o.id
      AND b.address = 'г. Терек, ул. Канкошева, 6 (Детская поликлиника)'
  );