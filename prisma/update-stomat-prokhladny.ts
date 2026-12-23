import { PrismaClient } from "../app/generated/prisma/client";
const prisma = new PrismaClient();
async function main() {
  const org = await prisma.organization.findFirst({ where: { name: { contains: "Стоматологическая поликлиника" }, city: { slug: "prokhladny" } } });
  if (!org) { console.log("Не найдено"); return; }
  await prisma.organization.update({
    where: { id: org.id },
    data: {
      name: "Стоматологическая поликлиника",
      phone: "+7 (86631) 4-44-49",
      website: "https://gauzpsp.ru",
      sourceInfo: "Яндекс.Карты",
      lastCheckedAt: new Date(),
    },
  });
  const branch = await prisma.branch.findFirst({ where: { organizationId: org.id, isMain: true } });
  if (branch) {
    await prisma.branch.update({
      where: { id: branch.id },
      data: {
        address: "г. Прохладный, ул. Карла Маркса, 27",
        phone: "+7 (86631) 4-44-49",
        schedule: "Пн–Сб 08:00–18:00, перерыв 12:30–14:00; Вс — выходной",
      },
    });
  }
  console.log("Стоматологическая поликлиника (Прохладный) обновлена");
}
main().catch(console.error).finally(() => prisma.$disconnect());