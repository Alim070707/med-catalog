import { PrismaClient } from "../app/generated/prisma/client";
const prisma = new PrismaClient();

async function main() {
  const orgs = await prisma.organization.findMany();
  for (const o of orgs) {
    const newSlug = "org-" + o.id;
    if (o.slug !== newSlug) {
      await prisma.organization.update({ where: { id: o.id }, data: { slug: newSlug } });
      console.log(o.name, "->", newSlug);
    }
  }
  console.log("Slugs fixed");
}
main().catch(console.error).finally(() => prisma.$disconnect());