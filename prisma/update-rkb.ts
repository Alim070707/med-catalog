import { PrismaClient } from "../app/generated/prisma/client";
const prisma = new PrismaClient();
async function main() {
  const org = await prisma.organization.findFirst({ where: { name: { contains: "Республиканская клиническая" } } });
  if (!org) { console.log("Не найдено"); return; }
  await prisma.organization.update({
    where: { id: org.id },
    data: {
      name: "Республиканская клиническая больница",
      phone: "+7 (8662) 42-56-22",
      website: "https://rkbkbr.ru",
      sourceInfo: "Яндекс.Карты / официальный сайт",
      lastCheckedAt: new Date(),
      branches: {
        deleteMany: {},
        create: [
          {
            address: "г. Нальчик, ул. Ногмова, 91",
            phone: "+7 (8662) 42-56-22",
            schedule: "Ежедневно, круглосуточно",
            isMain: true,
          },
        ],
      },
    },
  });
  console.log("РКБ обновлена");
}
main().catch(console.error).finally(() => prisma.$disconnect());