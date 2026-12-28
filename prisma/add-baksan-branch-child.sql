-- Добавляем филиал «Детская поликлиника» к Баксанской ЦРБ
INSERT INTO "Branch" ("organizationId", address, phone, schedule, "isMain", "createdAt", "updatedAt")
SELECT
  o.id,
  'г. Баксан, ул. имени Ю.А. Гагарина, 92 (Детская поликлиника)',
  '+7 (86634) 4-12-27',
  'Пн–Пт 08:00–18:00, Сб 08:00–17:00, Вс выходной',
  false,
  NOW(),
  NOW()
FROM "Organization" o
WHERE o.slug = 'baksanskaya-tsentralnaya-rayonnaya-bolnitsa'
  AND NOT EXISTS (
    SELECT 1 FROM "Branch" b
    WHERE b."organizationId" = o.id
      AND b.address = 'г. Баксан, ул. имени Ю.А. Гагарина, 92 (Детская поликлиника)'
  );