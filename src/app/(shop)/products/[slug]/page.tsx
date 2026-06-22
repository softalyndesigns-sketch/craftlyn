import { notFound } from "next/navigation";
import { ProductDetailClient } from "@/components/store/product-detail";
import { ReviewSection } from "@/components/store/review-section";
import { prisma } from "@/lib/db";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug, active: true },
    include: {
      category: true,
      images: { orderBy: { sortOrder: "asc" } },
      variants: true,
      reviews: {
        where: { approved: true },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!product) notFound();

  const avgRating =
    product.reviews.length > 0
      ? product.reviews.reduce((s, r) => s + r.rating, 0) / product.reviews.length
      : 0;

  return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <ProductDetailClient
          product={{
            ...product,
            avgRating,
            reviews: product.reviews.map((r) => ({
              ...r,
              createdAt: r.createdAt.toISOString(),
            })),
          }}
        />
        <ReviewSection
          productId={product.id}
          productName={product.name}
          reviews={product.reviews.map((r) => ({
            ...r,
            createdAt: r.createdAt.toISOString(),
          }))}
        />
      </div>
  );
}
