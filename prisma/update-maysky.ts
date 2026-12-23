import { PrismaClient } from "../app/generated/prisma/client";
const prisma = new PrismaClient();
async function main() {
  const org = await prisma.organization.findFirst({ where: { city: { slug: "maysky" } } });
  if (!org) { console.log("Не найдено"); return; }
  await prisma.organization.update({
    where: { id: org.id },
    data: {
      name: "Центральная районная больница Майского муниципального района",
      phone: "+7 (86633) 2-12-55",
      email: "muz.mrb@mail.ru",
      website: "https://mayrb.ru",
      sourceInfo: "Яндекс.Карты / mayrb.ru",
      lastCheckedAt: new Date(),
    },
  });
  const branch = await prisma.branch.findFirst({ where: { organizationId: org.id, isMain: true } });
  if (branch) {
    await prisma.branch.update({
      where: { id: branch.id },
      data: {
        address: "г. Майский, ул. Ленина, 10",
        phone: "+7 (86633) 2-12-55",
        schedule: "Пн–Пт 08:00–17:00",
      },
    });
  }
  console.log("Майская ЦРБ обновлена");
}
main().catch(console.error).finally(() => prisma.$disconnect());