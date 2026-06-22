import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const [admins, categories, products] = await Promise.all([
    prisma.admin.count(),
    prisma.category.count(),
    prisma.product.count(),
  ]);
  console.log(`Connected OK — Admins: ${admins}, Categories: ${categories}, Products: ${products}`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
