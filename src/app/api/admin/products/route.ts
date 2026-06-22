import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { slugify } from "@/lib/utils";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const products = await prisma.product.findMany({
    include: {
      category: true,
      images: { orderBy: { sortOrder: "asc" } },
      variants: true,
      _count: { select: { reviews: true } },
    },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(products);
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const slug = body.slug || slugify(body.name);

  const product = await prisma.product.create({
    data: {
      name: body.name,
      slug,
      description: body.description,
      shortDescription: body.shortDescription,
      basePrice: parseFloat(body.basePrice),
      moq: parseInt(body.moq) || 20,
      featured: body.featured ?? false,
      active: body.active ?? true,
      categoryId: body.categoryId,
      images: {
        create: (body.images || []).map(
          (img: { url: string; alt?: string }, i: number) => ({
            url: img.url,
            alt: img.alt,
            sortOrder: i,
          })
        ),
      },
      variants: {
        create: (body.variants || []).map(
          (v: { name: string; price: number; sku?: string; priceType?: string }) => ({
            name: v.name,
            price: parseFloat(String(v.price)),
            sku: v.sku,
            priceType: v.priceType || "fixed",
          })
        ),
      },
    },
    include: { images: true, variants: true, category: true },
  });

  return NextResponse.json(product);
}
