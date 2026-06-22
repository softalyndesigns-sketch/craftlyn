import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { PageBanner } from "@/components/store/page-banner";
import { ETSY } from "@/lib/etsy-catalog";
import { ArrowRight } from "lucide-react";

export default async function GalleryPage() {
  const products = await prisma.product.findMany({
    where: { active: true },
    include: { images: { orderBy: { sortOrder: "asc" }, take: 1 } },
    orderBy: { createdAt: "desc" },
  });

  const galleryImages = products
    .filter((p) => p.images[0]?.url)
    .map((p) => ({
      url: p.images[0].url,
      alt: p.name,
      slug: p.slug,
    }));

  return (
    <>
      <PageBanner
        label="Portfolio"
        title="Recent Work Gallery"
        description="Real product photos from our CraftlynStudio Etsy shop — custom patches and keychains for brands worldwide."
        image={galleryImages[0]?.url ?? ETSY.embroideredLogoPatches}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="columns-2 gap-4 sm:columns-3 lg:columns-4">
            {galleryImages.map((item, i) => (
              <Link
                key={item.slug}
                href={`/products/${item.slug}`}
                className="group relative mb-4 block break-inside-avoid overflow-hidden rounded-xl shadow-sm"
              >
                <Image
                  src={item.url}
                  alt={item.alt}
                  width={400}
                  height={i % 2 === 0 ? 500 : 350}
                  unoptimized
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-transparent to-transparent p-4 opacity-0 transition-opacity group-hover:opacity-100">
                  <p className="text-sm font-medium text-white line-clamp-2">{item.alt}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-16 rounded-2xl border border-border bg-card p-8 text-center sm:p-12">
            <h2 className="font-display text-2xl font-bold">Ready to create your own?</h2>
            <p className="mx-auto mt-2 max-w-md text-muted">
              Send us your logo or design and we&apos;ll produce a free digital proof within 24 hours.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-white hover:bg-primary-dark"
              >
                Get Free Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-lg border border-primary px-6 py-3 font-semibold text-primary hover:bg-primary/5"
              >
                Browse Products
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
