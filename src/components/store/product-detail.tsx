"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import { Star, Minus, Plus, ShoppingBag, Truck, Shield } from "lucide-react";
import { ProductImage } from "@/components/store/product-image";
import { ProductDescription } from "@/components/store/product-description";
import { useCart } from "@/components/store/cart-provider";

interface Variant {
  id: string;
  name: string;
  price: number;
  priceType: string;
}

interface Review {
  id: string;
  customerName: string;
  rating: number;
  title: string | null;
  comment: string;
  createdAt: string;
}

interface ProductDetailProps {
  product: {
    id: string;
    name: string;
    slug: string;
    description: string;
    basePrice: number;
    moq: number;
    category: { name: string; slug: string };
    images: { url: string; alt: string | null }[];
    variants: Variant[];
    reviews: Review[];
    avgRating: number;
  };
}

function ProductDetailClient({ product }: ProductDetailProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<Variant | null>(
    product.variants[0] || null
  );
  const [quantity, setQuantity] = useState(product.moq);
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const { refreshCart, openCart } = useCart();
  const imageRef = useRef<HTMLDivElement>(null);
  const infoHeaderRef = useRef<HTMLDivElement>(null);
  const [descMaxHeight, setDescMaxHeight] = useState<number | undefined>();

  useEffect(() => {
    function updateDescHeight() {
      if (!imageRef.current || !infoHeaderRef.current) return;
      if (window.innerWidth < 1024) {
        setDescMaxHeight(undefined);
        return;
      }
      const imageHeight = imageRef.current.offsetHeight;
      const headerHeight = infoHeaderRef.current.offsetHeight;
      setDescMaxHeight(Math.max(100, imageHeight - headerHeight - 48));
    }
    updateDescHeight();
    const ro = new ResizeObserver(updateDescHeight);
    if (imageRef.current) ro.observe(imageRef.current);
    window.addEventListener("resize", updateDescHeight);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateDescHeight);
    };
  }, [product.name]);

  const unitPrice = selectedVariant?.price ?? product.basePrice;
  const total = unitPrice * quantity;

  async function addToCart() {
    setAdding(true);
    try {
      await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product.id,
          variantId: selectedVariant?.id,
          quantity,
          productName: product.name,
          variantName: selectedVariant?.name,
          unitPrice,
          image: product.images[0]?.url,
          slug: product.slug,
        }),
      });
      setAdded(true);
      await refreshCart();
      openCart();
      setTimeout(() => setAdded(false), 2000);
    } finally {
      setAdding(false);
    }
  }

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
      <div>
        <div
          ref={imageRef}
          className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-border/20 shadow-inner"
        >
          <ProductImage
            src={product.images[selectedImage]?.url}
            alt={product.name}
            priority
            className="transition-transform duration-300"
          />
        </div>
        {product.images.length > 1 && (
          <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
            {product.images.map((img, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setSelectedImage(i)}
                className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-colors cursor-pointer ${
                  selectedImage === i ? "border-primary shadow-md" : "border-border hover:border-primary/50"
                }`}
              >
                <ProductImage src={img.url} alt="" className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex min-h-0 flex-col lg:min-h-full">
        <div ref={infoHeaderRef}>
          <p className="text-sm font-medium text-primary">{product.category.name}</p>
          <h1 className="mt-1 font-display text-3xl font-bold">{product.name}</h1>
          {product.avgRating > 0 && (
            <div className="mt-2 flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.round(product.avgRating)
                      ? "fill-accent text-accent"
                      : "text-border"
                  }`}
                />
              ))}
              <span className="ml-1 text-sm text-muted">
                ({product.reviews.length} reviews)
              </span>
            </div>
          )}
          <p className="mt-4 text-3xl font-bold text-primary">{formatPrice(unitPrice)}</p>
          <p className="text-sm text-muted">Minimum order: {product.moq} pieces</p>
        </div>

        <ProductDescription
          description={product.description}
          productName={product.name}
          maxHeight={descMaxHeight}
        />

        {product.variants.length > 0 && (
          <div className="mt-6">
            <p className="text-sm font-medium">Select Option</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.variants.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setSelectedVariant(v)}
                  className={`rounded-lg border px-4 py-2 text-sm transition-colors cursor-pointer ${
                    selectedVariant?.id === v.id
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  {v.name} — {formatPrice(v.price)}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6">
          <p className="text-sm font-medium">Quantity</p>
          <div className="mt-2 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setQuantity(Math.max(product.moq, quantity - 10))}
              className="rounded-lg border border-border p-2 hover:bg-border/50 cursor-pointer"
              aria-label="Decrease quantity"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-16 text-center text-lg font-medium">{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity(quantity + 10)}
              className="rounded-lg border border-border p-2 hover:bg-border/50 cursor-pointer"
              aria-label="Increase quantity"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-4 rounded-lg bg-border/30 p-4">
          <p className="text-sm text-muted">Total</p>
          <p className="text-2xl font-bold text-primary">{formatPrice(total)}</p>
        </div>

        <div className="mt-6 flex gap-3">
          <Button size="lg" className="flex-1" onClick={addToCart} disabled={adding}>
            <ShoppingBag className="h-5 w-5" />
            {adding ? "Adding..." : added ? "Added!" : "Add to Cart"}
          </Button>
          <Button variant="outline" size="lg" onClick={openCart}>
            View Cart
          </Button>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-3 text-sm text-muted">
            <Truck className="h-5 w-5 text-primary" />
            Worldwide shipping
          </div>
          <div className="flex items-center gap-3 text-sm text-muted">
            <Shield className="h-5 w-5 text-primary" />
            Free digital proof
          </div>
        </div>
      </div>
    </div>
  );
}

export { ProductDetailClient };
