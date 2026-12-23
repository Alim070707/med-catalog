import { PrismaClient } from "../app/generated/prisma/client";
const prisma = new PrismaClient();

const fakeNames = [
  "Клиника Зонтик",
  "Клиника Толстого",
  "МедЦентр Здоровье",
  "Медицинский центр Авиценна",
  "Клиника МедЭксперт",
  "Стоматология Дента-Про",
  "Клиника Здоровье+",
  "Стоматология Баксан",
  "МедЦентр Нарткала",
  "Клиника Терек-Мед",
  "МедЦентр Майский",
  "Клиника Эльбрус",
  "Стоматология Чегем",
];

async function main() {
  const res = await prisma.organization.deleteMany({ where: { name: { in: fakeNames } } });
  console.log("Удалено фейков:", res.count);
}
main().catch(console.error).finally(() => prisma.$disconnect());