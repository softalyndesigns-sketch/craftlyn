"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AdminHeader } from "@/components/admin/header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Plus, Trash2 } from "lucide-react";

interface Category {
  id: string;
  name: string;
}

interface Variant {
  name: string;
  price: string;
  sku: string;
}

interface ImageField {
  url: string;
  alt: string;
}

interface ProductFormProps {
  productId?: string;
  initial?: {
    name: string;
    slug: string;
    description: string;
    shortDescription: string;
    basePrice: string;
    moq: string;
    featured: boolean;
    active: boolean;
    categoryId: string;
    images: ImageField[];
    variants: Variant[];
  };
}

export function ProductForm({ productId, initial }: ProductFormProps) {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [name, setName] = useState(initial?.name || "");
  const [slug, setSlug] = useState(initial?.slug || "");
  const [description, setDescription] = useState(initial?.description || "");
  const [shortDescription, setShortDescription] = useState(initial?.shortDescription || "");
  const [basePrice, setBasePrice] = useState(initial?.basePrice || "");
  const [moq, setMoq] = useState(initial?.moq || "20");
  const [featured, setFeatured] = useState(initial?.featured ?? false);
  const [active, setActive] = useState(initial?.active ?? true);
  const [categoryId, setCategoryId] = useState(initial?.categoryId || "");
  const [images, setImages] = useState<ImageField[]>(
    initial?.images?.length ? initial.images : [{ url: "", alt: "" }]
  );
  const [variants, setVariants] = useState<Variant[]>(
    initial?.variants?.length ? initial.variants : [{ name: "", price: "", sku: "" }]
  );

  useEffect(() => {
    fetch("/api/admin/categories")
      .then((r) => r.json())
      .then((data) => {
        setCategories(data);
        if (!categoryId && data[0]) setCategoryId(data[0].id);
      });
  }, [categoryId]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const payload = {
      name,
      slug,
      description,
      shortDescription,
      basePrice,
      moq,
      featured,
      active,
      categoryId,
      images: images.filter((i) => i.url),
      variants: variants.filter((v) => v.name && v.price),
    };

    const url = productId
      ? `/api/admin/products/${productId}`
      : "/api/admin/products";
    const method = productId ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      router.push("/admin/products");
    } else {
      setError("Failed to save product");
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <AdminHeader
        title={productId ? "Edit Product" : "Add Product"}
        backHref="/admin/products"
        actions={
          <Button type="submit" disabled={loading}>
            {loading ? "Saving..." : "Save Product"}
          </Button>
        }
      />

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <Input label="Product Name *" value={name} onChange={(e) => setName(e.target.value)} required />
          <Input label="URL Slug" value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="auto-generated-from-name" />
          <Textarea label="Short Description" value={shortDescription} onChange={(e) => setShortDescription(e.target.value)} />
          <Textarea label="Full Description *" value={description} onChange={(e) => setDescription(e.target.value)} required rows={6} />

          <div>
            <div className="mb-2 flex items-center justify-between">
              <p className="text-sm font-medium">Product Images</p>
              <Button type="button" variant="ghost" size="sm" onClick={() => setImages([...images, { url: "", alt: "" }])}>
                <Plus className="h-4 w-4" /> Add Image
              </Button>
            </div>
            {images.map((img, i) => (
              <div key={i} className="mb-2 flex gap-2">
                <Input placeholder="Image URL" value={img.url} onChange={(e) => {
                  const next = [...images]; next[i].url = e.target.value; setImages(next);
                }} />
                <Input placeholder="Alt text" value={img.alt} onChange={(e) => {
                  const next = [...images]; next[i].alt = e.target.value; setImages(next);
                }} />
                {images.length > 1 && (
                  <Button type="button" variant="ghost" size="sm" onClick={() => setImages(images.filter((_, j) => j !== i))}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <p className="text-sm font-medium">Variations & Pricing</p>
              <Button type="button" variant="ghost" size="sm" onClick={() => setVariants([...variants, { name: "", price: "", sku: "" }])}>
                <Plus className="h-4 w-4" /> Add Variant
              </Button>
            </div>
            {variants.map((v, i) => (
              <div key={i} className="mb-2 grid gap-2 sm:grid-cols-3">
                <Input placeholder="Variant name (e.g. 50 pcs)" value={v.name} onChange={(e) => {
                  const next = [...variants]; next[i].name = e.target.value; setVariants(next);
                }} />
                <Input placeholder="Price" type="number" step="0.01" value={v.price} onChange={(e) => {
                  const next = [...variants]; next[i].price = e.target.value; setVariants(next);
                }} />
                <div className="flex gap-2">
                  <Input placeholder="SKU" value={v.sku} onChange={(e) => {
                    const next = [...variants]; next[i].sku = e.target.value; setVariants(next);
                  }} />
                  {variants.length > 1 && (
                    <Button type="button" variant="ghost" size="sm" onClick={() => setVariants(variants.filter((_, j) => j !== i))}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-border bg-card p-4 space-y-4">
            <Select
              label="Category *"
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              options={categories.map((c) => ({ value: c.id, label: c.name }))}
            />
            <Input label="Base Price ($) *" type="number" step="0.01" value={basePrice} onChange={(e) => setBasePrice(e.target.value)} required />
            <Input label="Minimum Order Qty" type="number" value={moq} onChange={(e) => setMoq(e.target.value)} />
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} />
              Featured product
            </label>
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="checkbox" checked={active} onChange={(e) => setActive(e.target.checked)} />
              Active (visible in store)
            </label>
          </div>
          {error && <p className="text-sm text-danger">{error}</p>}
        </div>
      </div>
    </form>
  );
}
