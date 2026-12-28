-- Добавляем филиал «Поликлиника» к ЦРБ имени А.А. Хацукова (с. Чегем-Второй)
INSERT INTO "Branch" ("organizationId", address, phone, schedule, "isMain", "createdAt", "updatedAt")
SELECT
  o.id,
  'с. Чегем-Второй, пер. Дышекова (Поликлиника)',
  '+7 (86630) 7-62-31',
  NULL,
  false,
  NOW(),
  NOW()
FROM "Organization" o
WHERE o.slug = 'tsentralnaya-rayonnaya-bolnitsa-imeni-khatsukova'
  AND NOT EXISTS (
    SELECT 1 FROM "Branch" b
    WHERE b."organizationId" = o.id
      AND b.address = 'с. Чегем-Второй, пер. Дышекова (Поликлиника)'
  );