-- Добавляем филиал «Психиатрический кабинет Районной Поликлиники» к ГБУЗ ММБ Урванское подразделение
INSERT INTO "Branch" ("organizationId", address, phone, schedule, "isMain", "createdAt", "updatedAt")
SELECT
  o.id,
  'г. Нарткала, Кабардинская ул., 149 (Психиатрический кабинет Районной Поликлиники)',
  '+7 (86635) 4-36-04',
  'Пн–Пт 08:00–13:00, Сб–Вс выходной',
  false,
  NOW(),
  NOW()
FROM "Organization" o
WHERE o.slug = 'gbuz-mmb-urvanskoe-podrazdelenie-poliklinika-1'
  AND NOT EXISTS (
    SELECT 1 FROM "Branch" b
    WHERE b."organizationId" = o.id
      AND b.address = 'г. Нарткала, Кабардинская ул., 149 (Психиатрический кабинет Районной Поликлиники)'
  );