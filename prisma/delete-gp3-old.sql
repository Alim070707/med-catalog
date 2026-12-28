-- Удаляем старую отдельную запись (связанные филиалы и специализации удалятся каскадно)
DELETE FROM "Organization"
WHERE slug = 'gbuz-gorodskaya-poliklinika-3-filial';