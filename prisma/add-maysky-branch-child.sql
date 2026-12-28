-- Добавляем филиал «Детская поликлиника» к Майской районной больнице
INSERT INTO "Branch" ("organizationId", address, phone, schedule, "isMain", "createdAt", "updatedAt")
SELECT
  o.id,
  'г. Майский, ул. Энгельса, 58 (Детская поликлиника)',
  '+7 (86633) 2-35-10',
  'Пн–Пт 08:00–17:00, Сб 08:00–16:00, Вс выходной',
  false,
  NOW(),
  NOW()
FROM "Organization" o
WHERE o.slug = 'mayskaya-rayonnaya-bolnitsa'
  AND NOT EXISTS (
    SELECT 1 FROM "Branch" b
    WHERE b."organizationId" = o.id
      AND b.address = 'г. Майский, ул. Энгельса, 58 (Детская поликлиника)'
  );