import Image from "next/image";
import Link from "next/link";
import { PageBanner } from "@/components/store/page-banner";
import { ETSY } from "@/lib/etsy-catalog";
import {
  Award,
  Shield,
  Globe,
  Package,
  Users,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

const milestones = [
  { value: "5000+", label: "Orders Completed" },
  { value: "50+", label: "Countries Served" },
  { value: "12", label: "Embroidery Heads" },
  { value: "98%", label: "Customer Satisfaction" },
];

const values = [
  "Free digital proof on every order",
  "Minimum order quantity from 20 pieces",
  "Iron-on, sew-on, and velcro backing options",
  "Up to 99 thread colors for embroidery",
  "Worldwide shipping with tracking",
  "Dedicated account manager for bulk orders",
];

export default function AboutPage() {
  return (
    <>
      <PageBanner
        label="Who We Are"
        title="About Craftlyn Studio"
        description="A trusted custom patches and keychains manufacturer serving brands, teams, and businesses across the globe."
        image={ETSY.embroideredLogoPatches}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="text-sm font-semibold uppercase tracking-widest text-primary">
                Our Story
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold">
                Crafting Quality Since Day One
              </h2>
              <p className="mt-4 text-muted leading-relaxed">
                Craftlyn Studio specializes in manufacturing premium custom patches and keychains
                for brands worldwide. From startups launching their first merch drop to established
                companies outfitting entire teams, we deliver consistent quality at scale.
              </p>
              <p className="mt-4 text-muted leading-relaxed">
                Our production facility is equipped with professional 12-head embroidery machines,
                enabling high-volume orders with fast turnaround times without compromising on
                stitch quality, color accuracy, or finishing.
              </p>
              <ul className="mt-6 space-y-2">
                {values.map((v) => (
                  <li key={v} className="flex items-start gap-2 text-sm">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {v}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
              <Image
                src={ETSY.embroideredLogoPatches}
                alt="Custom embroidered logo patches"
                fill
                unoptimized
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
          {milestones.map((m) => (
            <div key={m.label} className="text-center">
              <p className="font-display text-3xl font-bold text-primary sm:text-4xl">{m.value}</p>
              <p className="mt-1 text-sm text-muted">{m.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">
              Our Facility
            </span>
            <h2 className="mt-1 font-display text-3xl font-bold sm:text-4xl">
              Production Facility
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={ETSY.wovenPatches}
                  alt="Custom woven patches"
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent" />
                <Award className="absolute bottom-4 left-4 h-10 w-10 text-accent" />
              </div>
              <div className="p-8">
                <h3 className="font-display text-xl font-semibold">
                  12-Head Embroidery Machines
                </h3>
                <p className="mt-2 text-muted">
                  High-volume production with consistent stitching quality and fast turnaround
                  times on every order batch.
                </p>
              </div>
            </div>
            <div className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={ETSY.chenillePatches}
                  alt="Custom chenille patches"
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent" />
                <Shield className="absolute bottom-4 left-4 h-10 w-10 text-accent" />
              </div>
              <div className="p-8">
                <h3 className="font-display text-xl font-semibold">Quality Control</h3>
                <p className="mt-2 text-muted">
                  Every order is inspected before shipping for thread quality, color accuracy,
                  and finishing perfection.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <Globe className="mx-auto h-10 w-10 text-accent" />
          <h2 className="mt-4 font-display text-3xl font-bold">Trusted Worldwide</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/70">
            We&apos;ve shipped custom patches and keychains to brands in over 50 countries.
            Whether you&apos;re in the US, Europe, or Asia — we&apos;ve got you covered.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-white hover:bg-primary-dark"
            >
              <Package className="h-4 w-4" />
              Shop Products
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-6 py-3 font-semibold text-white hover:bg-white/10"
            >
              <Users className="h-4 w-4" />
              Contact Us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
