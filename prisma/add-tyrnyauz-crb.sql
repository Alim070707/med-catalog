-- 1. Организация
INSERT INTO "Organization" (name, slug, "typeId", "cityId", description, phone, website, "yandexUrl", "sourceInfo", "lastCheckedAt", status, "createdAt", "updatedAt")
SELECT
  'Центральная районная больница Эльбрусского муниципального района',
  'tsentralnaya-rayonnaya-bolnitsa-elbrusskogo-rayona',
  (SELECT id FROM "OrgType" WHERE slug = 'bolnitsa'),
  (SELECT id FROM "City" WHERE slug = 'tyrnyauz'),
  'Центральная районная больница Эльбрусского муниципального района в Тырныаузе.',
  '+7 (86638) 4-56-83',
  'http://гбузцрбэмр.рф',
  'https://yandex.ru/maps/?text=Тырныауз, Эльбрусский просп., 65',
  'Яндекс Карты',
  NOW(),
  'PUBLISHED',
  NOW(),
  NOW()
WHERE NOT EXISTS (SELECT 1 FROM "Organization" WHERE slug = 'tsentralnaya-rayonnaya-bolnitsa-elbrusskogo-rayona');

-- 2. Специализации (Терапия, Педиатрия, Хирургия)
INSERT INTO "OrganizationSpecialization" ("organizationId", "specializationId")
SELECT o.id, s.id
FROM "Organization" o, "Specialization" s
WHERE o.slug = 'tsentralnaya-rayonnaya-bolnitsa-elbrusskogo-rayona'
  AND s.slug IN ('terapiya', 'pediatriya', 'khirurgiya')
ON CONFLICT DO NOTHING;

-- 3. Филиал (Детская поликлиника)
INSERT INTO "Branch" ("organizationId", address, phone, schedule, "isMain", "createdAt", "updatedAt")
SELECT
  o.id,
  'г. Тырныауз, Эльбрусский просп., 65 (Детская поликлиника)',
  '+7 (86638) 4-56-83',
  'Пн–Сб 08:00–18:00, Вс выходной',
  true,
  NOW(),
  NOW()
FROM "Organization" o
WHERE o.slug = 'tsentralnaya-rayonnaya-bolnitsa-elbrusskogo-rayona'
  AND NOT EXISTS (
    SELECT 1 FROM "Branch" b
    WHERE b."organizationId" = o.id
      AND b.address = 'г. Тырныауз, Эльбрусский просп., 65 (Детская поликлиника)'
  );