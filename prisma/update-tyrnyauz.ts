import { PrismaClient } from "../app/generated/prisma/client";
const prisma = new PrismaClient();
async function main() {
  const org = await prisma.organization.findFirst({ where: { city: { slug: "tyrnyauz" } } });
  if (!org) { console.log("Не найдено"); return; }
  await prisma.organization.update({
    where: { id: org.id },
    data: {
      name: "Центральная районная больница Эльбрусского муниципального района",
      phone: "+7 (86638) 4-26-83",
      sourceInfo: "Яндекс.Карты",
      lastCheckedAt: new Date(),
    },
  });
  const branch = await prisma.branch.findFirst({ where: { organizationId: org.id, isMain: true } });
  if (branch) {
    await prisma.branch.update({
      where: { id: branch.id },
      data: {
        address: "г. Тырныауз, ул. Гызыева, 16",
        phone: "+7 (86638) 4-26-83",
        schedule: "Ежедневно, круглосуточно",
      },
    });
  }
  console.log("Тырныаузская ЦРБ обновлена");
}
main().catch(console.error).finally(() => prisma.$disconnect());