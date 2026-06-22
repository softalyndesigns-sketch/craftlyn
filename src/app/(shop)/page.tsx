import Link from "next/link";
import { prisma } from "@/lib/db";
import { ProductCard } from "@/components/store/product-card";
import { HeroSlider } from "@/components/store/hero-slider";
import {
  Shield,
  Globe,
  Package,
  Truck,
  Clock,
  Users,
  TrendingUp,
  ArrowRight,
  Layers,
  ImageIcon,
  Info,
  Mail,
} from "lucide-react";

async function getFeaturedProducts() {
  const products = await prisma.product.findMany({
    where: { active: true, featured: true },
    include: {
      images: { orderBy: { sortOrder: "asc" }, take: 1 },
      category: true,
      reviews: { where: { approved: true } },
    },
    take: 4,
  });
  return products.map((p) => ({
    ...p,
    rating:
      p.reviews.length > 0
        ? p.reviews.reduce((s, r) => s + r.rating, 0) / p.reviews.length
        : 0,
    reviewCount: p.reviews.length,
  }));
}

const explorePages = [
  {
    href: "/services",
    icon: Layers,
    title: "Our Services",
    desc: "Patches, keychains & custom manufacturing",
    color: "bg-primary/10 text-primary",
  },
  {
    href: "/gallery",
    icon: ImageIcon,
    title: "Gallery",
    desc: "Browse our recent work & portfolio",
    color: "bg-accent/20 text-secondary",
  },
  {
    href: "/about",
    icon: Info,
    title: "About Us",
    desc: "Our story, facility & production process",
    color: "bg-secondary/10 text-secondary",
  },
  {
    href: "/contact",
    icon: Mail,
    title: "Contact",
    desc: "Get in touch or request a free quote",
    color: "bg-primary/10 text-primary",
  },
];

export default async function HomePage() {
  const featured = await getFeaturedProducts();

  const stats = [
    { value: "5000+", label: "Orders Delivered", icon: Package },
    { value: "50+", label: "Countries Served", icon: Globe },
    { value: "12", label: "Embroidery Heads", icon: TrendingUp },
    { value: "98%", label: "Satisfaction Rate", icon: Users },
  ];

  const trustFeatures = [
    { icon: Clock, title: "Fast Turnaround", desc: "Production starts after proof approval" },
    { icon: Shield, title: "Quality Guaranteed", desc: "Every batch inspected before shipping" },
    { icon: Truck, title: "Global Shipping", desc: "Delivered to 50+ countries worldwide" },
  ];

  return (
    <>
      <HeroSlider />

      <section className="relative border-b border-border bg-gradient-to-b from-card to-background py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="group rounded-2xl border border-border/60 bg-card p-6 text-center shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-4 font-display text-3xl font-bold text-primary sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm font-medium text-muted">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-b border-border bg-secondary py-8 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-8 px-4 sm:px-6 lg:px-8">
          {trustFeatures.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10">
                  <Icon className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="text-sm font-semibold">{f.title}</p>
                  <p className="text-xs text-white/60">{f.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Explore pages */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">
              Explore
            </span>
            <h2 className="mt-1 font-display text-3xl font-bold sm:text-4xl">
              Discover Craftlyn Studio
            </h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {explorePages.map((page) => {
              const Icon = page.icon;
              return (
                <Link
                  key={page.href}
                  href={page.href}
                  className="group rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"
                >
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${page.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold group-hover:text-primary">
                    {page.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{page.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    Learn more
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products preview */}
      <section className="border-t border-border bg-card py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <span className="text-sm font-semibold uppercase tracking-widest text-primary">
                Best Sellers
              </span>
              <h2 className="mt-1 font-display text-3xl font-bold sm:text-4xl">
                Featured Products
              </h2>
              <p className="mt-2 max-w-lg text-muted">
                Our most popular custom patches and keychains — all with free digital proof.
              </p>
            </div>
            <Link
              href="/products"
              className="hidden items-center gap-1 rounded-lg border border-primary px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white sm:inline-flex"
            >
              View All
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => (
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
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-dark"
            >
              Shop All Products
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 rounded-lg border border-primary px-6 py-3 text-sm font-semibold text-primary hover:bg-primary/5"
            >
              Get Free Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
