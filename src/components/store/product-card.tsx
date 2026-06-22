import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { Star, ShoppingBag } from "lucide-react";
import { ProductImage } from "./product-image";

interface ProductCardProps {
  id: string;
  name: string;
  slug: string;
  shortDescription?: string | null;
  basePrice: number;
  moq: number;
  image?: string | null;
  categorySlug?: string;
  categoryName?: string;
  rating?: number;
  reviewCount?: number;
}

export function ProductCard({
  name,
  slug,
  shortDescription,
  basePrice,
  moq,
  image,
  categorySlug,
  categoryName,
  rating,
  reviewCount,
}: ProductCardProps) {
  return (
    <Link
      href={`/products/${slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-xl"
    >
      <div className="relative aspect-square overflow-hidden bg-border/20">
        <ProductImage
          src={image}
          alt={name}
          className="transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
        {categoryName && (
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-secondary shadow-sm backdrop-blur-sm">
            {categoryName}
          </span>
        )}
        <span className="absolute bottom-3 right-3 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-primary text-white opacity-0 shadow-lg transition-all group-hover:translate-y-0 group-hover:opacity-100">
          <ShoppingBag className="h-4 w-4" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
          {name}
        </h3>
        {shortDescription && (
          <p className="mt-1.5 line-clamp-2 text-sm text-muted">{shortDescription}</p>
        )}
        {rating !== undefined && rating > 0 && (
          <div className="mt-2 flex items-center gap-1">
            <Star className="h-4 w-4 fill-accent text-accent" />
            <span className="text-sm font-medium">{rating.toFixed(1)}</span>
            {reviewCount !== undefined && reviewCount > 0 && (
              <span className="text-xs text-muted">({reviewCount})</span>
            )}
          </div>
        )}
        <div className="mt-auto flex items-end justify-between border-t border-border/60 pt-4">
          <div>
            <p className="text-xl font-bold text-primary">{formatPrice(basePrice)}</p>
            <p className="text-xs text-muted">MOQ: {moq} pcs · Free proof</p>
          </div>
          <span className="rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
            View →
          </span>
        </div>
      </div>
    </Link>
  );
}
