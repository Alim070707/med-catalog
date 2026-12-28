-- 1. Обновляем название и телефон у существующей организации (ГБУЗ ММБ)
UPDATE "Organization"
SET
  name = 'Межрайонная многопрофильная больница (ГБУЗ ММБ, Урванское подразделение)',
  phone = '+7 (964) 037-94-20',
  "updatedAt" = NOW()
WHERE slug = 'gbuz-mmb-urvanskoe-podrazdelenie-poliklinika-1';

-- 2. Обновляем основной филиал (график с перерывом и телефон)
UPDATE "Branch"
SET
  address = 'г. Нарткала, ул. имени Т.Х. Эркенова, 59 (Поликлиника № 1)',
  phone = '+7 (964) 037-94-20',
  schedule = 'Пн–Пт 09:00–18:00 (перерыв 13:00–14:00), Сб 09:00–13:00, Вс выходной',
  "updatedAt" = NOW()
WHERE "organizationId" = (SELECT id FROM "Organization" WHERE slug = 'gbuz-mmb-urvanskoe-podrazdelenie-poliklinika-1')
  AND "isMain" = true;