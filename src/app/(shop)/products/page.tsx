import { ProductCard } from "@/components/store/product-card";
import { prisma } from "@/lib/db";
import Link from "next/link";
import { MANUFACTURE_CATEGORIES } from "@/lib/categories";
import { ETSY } from "@/lib/etsy-catalog";

interface ProductsPageProps {
  searchParams: Promise<{ category?: string; q?: string }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const categories = await prisma.category.findMany({ orderBy: { sortOrder: "asc" } });

  const where: Record<string, unknown> = { active: true };
  const activeCat = params.category
    ? categories.find((c) => c.slug === params.category)
    : null;
  if (activeCat) where.categoryId = activeCat.id;

  if (params.q) {
    where.OR = [
      { name: { contains: params.q } },
      { description: { contains: params.q } },
    ];
  }

  const products = await prisma.product.findMany({
    where,
    include: {
      images: { orderBy: { sortOrder: "asc" }, take: 1 },
      category: true,
      reviews: { where: { approved: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  const mapped = products.map((p) => ({
    ...p,
    rating:
      p.reviews.length > 0
        ? p.reviews.reduce((s, r) => s + r.rating, 0) / p.reviews.length
        : 0,
    reviewCount: p.reviews.length,
  }));

  return (
    <div>
      {/* Page banner */}
      <div className="relative overflow-hidden bg-secondary py-16 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: `url(${ETSY.embroideredLogoPatches})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 to-secondary/70" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-sm font-semibold uppercase tracking-widest text-accent">
            Shop
          </span>
          <h1 className="mt-1 font-display text-4xl font-bold">
            {activeCat ? activeCat.name : "All Products"}
          </h1>
          <p className="mt-2 max-w-lg text-white/70">
            Custom patches and keychains with free digital proof. MOQ from 20 pieces.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-2">
          <Link
            href="/products"
            className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
              !params.category
                ? "bg-primary text-white shadow-md shadow-primary/25"
                : "bg-card text-muted ring-1 ring-border hover:ring-primary/40"
            }`}
          >
            All
          </Link>
          {categories.map((cat) => {
            const meta = MANUFACTURE_CATEGORIES.find((m) => m.slug === cat.slug);
            const Icon = meta?.icon;
            return (
              <Link
                key={cat.id}
                href={`/products?category=${cat.slug}`}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  params.category === cat.slug
                    ? "bg-primary text-white shadow-md shadow-primary/25"
                    : "bg-card text-muted ring-1 ring-border hover:ring-primary/40"
                }`}
              >
                {Icon && <Icon className="h-3.5 w-3.5" />}
                {cat.name}
              </Link>
            );
          })}
        </div>

        <p className="mt-6 text-sm text-muted">
          Showing {mapped.length} product{mapped.length !== 1 ? "s" : ""}
        </p>

        {mapped.length === 0 ? (
          <div className="mt-16 rounded-2xl border border-dashed border-border bg-card py-16 text-center">
            <p className="text-lg font-medium text-muted">No products found.</p>
            <Link href="/products" className="mt-4 inline-block text-primary hover:underline">
              View all products
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {mapped.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                slug={product.slug}
                shortDescription={product.shortDescription}
                basePrice={product.basePrice}
                moq={product.moq}
                image={product.images[0]?.url}
                categorySlug={product.category.slug}
                categoryName={product.category.name}
                rating={product.rating}
                reviewCount={product.reviewCount}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
