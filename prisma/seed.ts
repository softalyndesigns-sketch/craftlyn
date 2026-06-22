import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../src/lib/auth";
import {
  fetchEtsyListings,
  buildVariants,
} from "../src/lib/etsy";

const prisma = new PrismaClient();

const categories = [
  { name: "Embroidered Patches", slug: "embroidered-patches", sortOrder: 1 },
  { name: "Woven Patches", slug: "woven-patches", sortOrder: 2 },
  { name: "PVC Patches", slug: "pvc-patches", sortOrder: 3 },
  { name: "Chenille Patches", slug: "chenille-patches", sortOrder: 4 },
  { name: "Leather Patches", slug: "leather-patches", sortOrder: 5 },
  { name: "Hat Patches", slug: "hat-patches", sortOrder: 6 },
  { name: "PVC Keychains", slug: "pvc-keychains", sortOrder: 7 },
  { name: "Embroidered Keychains", slug: "embroidered-keychains", sortOrder: 8 },
];

async function importEtsyProducts(categoryMap: Record<string, string>) {
  console.log("Fetching products from Etsy (CraftlynStudio)...");
  const listings = await fetchEtsyListings();
  console.log(`Found ${listings.length} Etsy listings.`);

  const importedSlugs: string[] = [];

  for (let i = 0; i < listings.length; i++) {
    const listing = listings[i];
    const categoryId =
      categoryMap[listing.categorySlug] ?? categoryMap["embroidered-patches"];
    const variants = buildVariants(listing.price, listing.moq);

    const existing = await prisma.product.findUnique({ where: { slug: listing.slug } });
    const productData = {
      name: listing.title,
      description: `${listing.description}\n\n---\nEtsy: ${listing.link}`,
      shortDescription: listing.shortDescription,
      basePrice: listing.price,
      moq: listing.moq,
      featured: i < 8,
      active: true,
      categoryId,
    };

    if (existing) {
      await prisma.productImage.deleteMany({ where: { productId: existing.id } });
      await prisma.productVariant.deleteMany({ where: { productId: existing.id } });
      await prisma.product.update({
        where: { id: existing.id },
        data: {
          ...productData,
          images: {
            create: [{ url: listing.image, alt: listing.title, sortOrder: 0 }],
          },
          variants: {
            create: variants.map((v) => ({
              name: v.name,
              price: v.price,
              priceType: "fixed",
              sku: `ETSY-${listing.listingId}`,
            })),
          },
        },
      });
    } else {
      await prisma.product.create({
        data: {
          slug: listing.slug,
          ...productData,
          images: {
            create: [{ url: listing.image, alt: listing.title, sortOrder: 0 }],
          },
          variants: {
            create: variants.map((v) => ({
              name: v.name,
              price: v.price,
              priceType: "fixed",
              sku: `ETSY-${listing.listingId}`,
            })),
          },
        },
      });
    }

    importedSlugs.push(listing.slug);
    console.log(`  ✓ ${listing.title}`);
  }

  await prisma.product.updateMany({
    where: { slug: { notIn: importedSlugs } },
    data: { active: false, featured: false },
  });

  return listings.length;
}

async function main() {
  console.log("Seeding database...");

  const adminEmail = process.env.ADMIN_EMAIL || "admin@craftlynstudio.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "admin123";
  const adminName = process.env.ADMIN_NAME || "Craftlyn Admin";

  await prisma.admin.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      password: await hashPassword(adminPassword),
      name: adminName,
    },
  });

  await prisma.storeSettings.upsert({
    where: { id: "default" },
    update: {},
    create: { id: "default" },
  });

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
  }

  const categoryMap = Object.fromEntries(
    (await prisma.category.findMany()).map((c) => [c.slug, c.id])
  );

  const count = await importEtsyProducts(categoryMap);

  const firstProduct = await prisma.product.findFirst({ where: { active: true } });
  if (firstProduct) {
    const existingReviews = await prisma.review.count();
    if (existingReviews === 0) {
      await prisma.review.createMany({
        data: [
          {
            productId: firstProduct.id,
            customerName: "Mike R.",
            rating: 5,
            title: "Excellent quality patches!",
            comment:
              "Ordered 100 custom embroidered patches for our brand. Quality exceeded expectations and delivery was fast.",
            approved: true,
          },
          {
            productId: firstProduct.id,
            customerName: "Sarah T.",
            rating: 5,
            title: "Great communication",
            comment:
              "The free digital proof process was smooth. They made revisions until we were 100% happy.",
            approved: true,
          },
        ],
      });
    }
  }

  console.log(`\nSeed completed! ${count} Etsy products imported with images.`);
  console.log(`Admin login: ${adminEmail} / ${adminPassword}`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
