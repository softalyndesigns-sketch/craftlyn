import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MANUFACTURE_CATEGORIES } from "@/lib/categories";

export function ManufactureGrid() {
  return (
    <section className="relative overflow-hidden bg-card py-20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(196,92,38,0.06),transparent_60%)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Our Expertise
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
            Products We Manufacture
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted">
            Real products from our CraftlynStudio Etsy shop — click any category to browse.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MANUFACTURE_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.slug}
                href={`/products?category=${cat.slug}`}
                className="group relative overflow-hidden rounded-2xl border border-border bg-background shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl"
              >
                <div className="relative h-40 overflow-hidden bg-border/20">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/30 to-transparent" />
                  <div className="absolute bottom-3 left-3 flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-white shadow-lg">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold leading-snug group-hover:text-primary">
                      {cat.name}
                    </h3>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm text-muted">{cat.description}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
