-- Добавляем филиал «Детская поликлиника» к ГБУЗ ММБ Урванское подразделение
INSERT INTO "Branch" ("organizationId", address, phone, schedule, "isMain", "createdAt", "updatedAt")
SELECT
  o.id,
  'г. Нарткала, ул. Шекихачева, 8 (Детская поликлиника)',
  '+7 (86635) 4-30-80',
  'Пн–Пт 08:00–18:00, Сб 08:00–17:00, Вс выходной',
  false,
  NOW(),
  NOW()
FROM "Organization" o
WHERE o.slug = 'gbuz-mmb-urvanskoe-podrazdelenie-poliklinika-1'
  AND NOT EXISTS (
    SELECT 1 FROM "Branch" b
    WHERE b."organizationId" = o.id
      AND b.address = 'г. Нарткала, ул. Шекихачева, 8 (Детская поликлиника)'
  );