import { prisma } from "@/lib/db";
import { fetchEtsyListings } from "@/lib/etsy";
import { getSession } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function POST() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const listings = await fetchEtsyListings();
    const categories = await prisma.category.findMany();
    const categoryMap = Object.fromEntries(categories.map((c) => [c.slug, c.id]));
    const importedSlugs: string[] = [];

    for (let i = 0; i < listings.length; i++) {
      const listing = listings[i];
      const categoryId =
        categoryMap[listing.categorySlug] ?? categoryMap["embroidered-patches"];

      const existing = await prisma.product.findUnique({ where: { slug: listing.slug } });
      const data = {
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
        await prisma.product.update({
          where: { id: existing.id },
          data: {
            ...data,
            images: {
              create: [{ url: listing.image, alt: listing.title, sortOrder: 0 }],
            },
          },
        });
      } else {
        await prisma.product.create({
          data: {
            slug: listing.slug,
            ...data,
            images: {
              create: [{ url: listing.image, alt: listing.title, sortOrder: 0 }],
            },
            variants: {
              create: [
                { name: `${listing.moq} pieces`, price: listing.price * listing.moq, priceType: "fixed" },
              ],
            },
          },
        });
      }
      importedSlugs.push(listing.slug);
    }

    await prisma.product.updateMany({
      where: { slug: { notIn: importedSlugs } },
      data: { active: false, featured: false },
    });

    return NextResponse.json({ success: true, count: listings.length });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Import failed" },
      { status: 500 }
    );
  }
}
