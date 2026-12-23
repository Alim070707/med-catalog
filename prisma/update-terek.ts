import { PrismaClient } from "../app/generated/prisma/client";
const prisma = new PrismaClient();
async function main() {
  const org = await prisma.organization.findFirst({ where: { city: { slug: "terek" } } });
  if (!org) { console.log("Не найдено"); return; }
  await prisma.organization.update({
    where: { id: org.id },
    data: {
      name: "Центральная районная больница Терского муниципального района",
      phone: "+7 (8662) 49-60-99",
      website: "https://terekcrb.ru",
      sourceInfo: "Яндекс.Карты / официальный сайт",
      lastCheckedAt: new Date(),
    },
  });
  const branch = await prisma.branch.findFirst({ where: { organizationId: org.id, isMain: true } });
  if (branch) {
    await prisma.branch.update({
      where: { id: branch.id },
      data: {
        address: "г. Терек, ул. Панагова, 110",
        phone: "+7 (86632) 4-10-03",
        schedule: "Ежедневно, круглосуточно",
      },
    });
  }
  console.log("Терекская ЦРБ обновлена");
}
main().catch(console.error).finally(() => prisma.$disconnect());