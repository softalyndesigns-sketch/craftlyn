import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import {
  fetchEtsyListings,
  buildVariants,
  type EtsyListing,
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

async function upsertListing(
  listing: EtsyListing,
  categoryMap: Record<string, string>,
  featured: boolean
) {
  const categoryId = categoryMap[listing.categorySlug] ?? categoryMap["embroidered-patches"];
  const variants = buildVariants(listing.price, listing.moq);

  const existing = await prisma.product.findUnique({ where: { slug: listing.slug } });

  const productData = {
    name: listing.title,
    description: `${listing.description}\n\n---\nSource: ${listing.link}`,
    shortDescription: listing.shortDescription,
    basePrice: listing.price,
    moq: listing.moq,
    featured,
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
            sku: `ETSY-${listing.listingId}-${v.name.replace(/\s+/g, "")}`,
          })),
        },
      },
    });
    return existing.id;
  }

  const created = await prisma.product.create({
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
          sku: `ETSY-${listing.listingId}-${v.name.replace(/\s+/g, "")}`,
        })),
      },
    },
  });
  return created.id;
}

async function main() {
  console.log("Fetching CraftlynStudio Etsy listings...");
  const listings = await fetchEtsyListings();
  console.log(`Found ${listings.length} listings from Etsy RSS.`);

  if (listings.length === 0) {
    throw new Error("No listings found — Etsy RSS may be unavailable.");
  }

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

  const importedSlugs: string[] = [];

  for (let i = 0; i < listings.length; i++) {
    const listing = listings[i];
    console.log(`  → ${listing.title}`);
    console.log(`    Image: ${listing.image}`);
    await upsertListing(listing, categoryMap, i < 8);
    importedSlugs.push(listing.slug);
  }

  // Deactivate old placeholder products not from Etsy
  const deactivated = await prisma.product.updateMany({
    where: { slug: { notIn: importedSlugs } },
    data: { active: false, featured: false },
  });

  console.log(`\nImported ${listings.length} Etsy products with images.`);
  if (deactivated.count > 0) {
    console.log(`Deactivated ${deactivated.count} old placeholder product(s).`);
  }
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
