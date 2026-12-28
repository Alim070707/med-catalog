import { prisma } from "./db";

async function main() {
  await prisma.branchService.deleteMany();
  await prisma.branchSpecialization.deleteMany();
  await prisma.organizationService.deleteMany();
  await prisma.organizationSpecialization.deleteMany();
  await prisma.branch.deleteMany();
  await prisma.organization.deleteMany();

  console.log("All organizations, branches and relations cleared.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });