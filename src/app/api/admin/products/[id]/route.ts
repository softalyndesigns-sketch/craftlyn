import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { slugify } from "@/lib/utils";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const product = await prisma.product.findUnique({
    where: { id },
    include: { images: true, variants: true, category: true },
  });
  if (!product) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(product);
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const body = await request.json();

  await prisma.productImage.deleteMany({ where: { productId: id } });
  await prisma.productVariant.deleteMany({ where: { productId: id } });

  const product = await prisma.product.update({
    where: { id },
    data: {
      name: body.name,
      slug: body.slug || slugify(body.name),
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

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  await prisma.product.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
