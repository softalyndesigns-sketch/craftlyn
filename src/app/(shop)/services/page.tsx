import Image from "next/image";
import Link from "next/link";
import { PageBanner } from "@/components/store/page-banner";
import { ManufactureGrid } from "@/components/store/manufacture-grid";
import { ETSY } from "@/lib/etsy-catalog";
import { Award, Shield, Truck, Clock, ArrowRight } from "lucide-react";

const processSteps = [
  {
    step: "01",
    title: "Send Your Design",
    desc: "Upload your logo, artwork, or sketch. We accept AI, PDF, PNG, and JPG files.",
  },
  {
    step: "02",
    title: "Free Digital Proof",
    desc: "Our team creates a digital mockup for your approval — unlimited revisions included.",
  },
  {
    step: "03",
    title: "Production",
    desc: "Once approved, we manufacture on our 12-head embroidery machines with strict QC.",
  },
  {
    step: "04",
    title: "Worldwide Delivery",
    desc: "Your order is inspected, packed, and shipped to your door anywhere in the world.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        label="What We Do"
        title="Our Services"
        description="From embroidered patches to custom keychains — we manufacture premium branded products for businesses worldwide."
        image={ETSY.wovenPatches}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Award, title: "Free Digital Proof", desc: "On every order, no exceptions" },
              { icon: Shield, title: "Quality Control", desc: "Inspected before every shipment" },
              { icon: Clock, title: "Fast Turnaround", desc: "Production starts after approval" },
              { icon: Truck, title: "Global Shipping", desc: "Delivered to 50+ countries" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-border bg-card p-6 text-center shadow-sm"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-semibold">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ManufactureGrid />

      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">
              How It Works
            </span>
            <h2 className="mt-1 font-display text-3xl font-bold">Our Process</h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((s) => (
              <div key={s.step} className="relative rounded-2xl border border-border bg-card p-6">
                <span className="font-display text-4xl font-bold text-primary/20">{s.step}</span>
                <h3 className="mt-2 font-display text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl bg-secondary text-white">
            <div className="grid md:grid-cols-2">
              <div className="relative h-64 md:h-auto">
                <Image
                  src={ETSY.embroideredLogoPatches}
                  alt="Custom embroidered patches production"
                  fill
                  unoptimized
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-secondary/40 md:bg-transparent md:bg-gradient-to-r md:from-transparent md:to-secondary" />
              </div>
              <div className="flex flex-col justify-center p-8 sm:p-12">
                <h2 className="font-display text-2xl font-bold sm:text-3xl">
                  State-of-the-Art Production
                </h2>
                <p className="mt-3 text-white/75">
                  Our facility runs professional 12-head embroidery machines for high-volume,
                  consistent quality production on every batch.
                </p>
                <Link
                  href="/about"
                  className="mt-6 inline-flex w-fit items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-white hover:bg-primary-dark"
                >
                  Learn About Our Facility
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
