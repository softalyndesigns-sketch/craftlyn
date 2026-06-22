import { PageBanner } from "@/components/store/page-banner";
import { QuoteForm } from "@/components/store/quote-form";
import { ETSY } from "@/lib/etsy-catalog";
import { CheckCircle } from "lucide-react";

export default function QuotePage() {
  return (
    <>
      <PageBanner
        label="Free Quote"
        title="Get a Custom Quote"
        description="Tell us about your project and receive a free digital proof within 24 hours. MOQ starts at 20 pieces."
        image={ETSY.embroideredLogoPatches}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap justify-center gap-4">
            {["Free Digital Proof", "20 Piece MOQ", "Worldwide Shipping"].map((item) => (
              <span
                key={item}
                className="flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary"
              >
                <CheckCircle className="h-4 w-4" />
                {item}
              </span>
            ))}
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-xl sm:p-10">
            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary/10" />
            <div className="absolute -bottom-8 -left-8 h-24 w-24 rounded-full bg-accent/10" />
            <div className="relative">
              <h2 className="text-center font-display text-2xl font-bold">
                Request Your Quote
              </h2>
              <p className="mt-2 text-center text-sm text-muted">
                Fill in the details below and our team will get back to you shortly.
              </p>
              <div className="mt-8">
                <QuoteForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
