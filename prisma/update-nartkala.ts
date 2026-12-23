import { PrismaClient } from "../app/generated/prisma/client";
const prisma = new PrismaClient();
async function main() {
  const org = await prisma.organization.findFirst({ where: { city: { slug: "nartkala" } } });
  if (!org) { console.log("Не найдено"); return; }
  await prisma.organization.update({
    where: { id: org.id },
    data: {
      name: "Межрайонная многопрофильная больница",
      phone: "+7 (964) 037-94-20",
      website: "https://nartkala-crb.ru",
      sourceInfo: "Яндекс.Карты / официальный сайт",
      lastCheckedAt: new Date(),
    },
  });
  const branch = await prisma.branch.findFirst({ where: { organizationId: org.id, isMain: true } });
  if (branch) {
    await prisma.branch.update({
      where: { id: branch.id },
      data: {
        address: "г. Нарткала, ул. имени Т.Х. Эркенова, 59",
        phone: "+7 (964) 037-94-20",
        schedule: "Пн–Пт 09:00–18:00, перерыв 13:00–14:00; Сб 09:00–13:00",
      },
    });
  }
  console.log("Нарткалинская больница обновлена");
}
main().catch(console.error).finally(() => prisma.$disconnect());