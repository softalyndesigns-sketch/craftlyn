"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ProductForm } from "@/components/admin/product-form";

export default function EditProductPage() {
  const params = useParams();
  const id = params.id as string;
  const [initial, setInitial] = useState<Parameters<typeof ProductForm>[0]["initial"]>();

  useEffect(() => {
    fetch(`/api/admin/products/${id}`)
      .then((r) => r.json())
      .then((p) => {
        setInitial({
          name: p.name,
          slug: p.slug,
          description: p.description,
          shortDescription: p.shortDescription || "",
          basePrice: String(p.basePrice),
          moq: String(p.moq),
          featured: p.featured,
          active: p.active,
          categoryId: p.categoryId,
          images: p.images.length
            ? p.images.map((i: { url: string; alt: string | null }) => ({
                url: i.url,
                alt: i.alt || "",
              }))
            : [{ url: "", alt: "" }],
          variants: p.variants.length
            ? p.variants.map((v: { name: string; price: number; sku: string | null }) => ({
                name: v.name,
                price: String(v.price),
                sku: v.sku || "",
              }))
            : [{ name: "", price: "", sku: "" }],
        });
      });
  }, [id]);

  if (!initial) return <p className="text-muted">Loading...</p>;
  return <ProductForm productId={id} initial={initial} />;
}
