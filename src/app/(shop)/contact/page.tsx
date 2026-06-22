import Link from "next/link";
import { PageBanner } from "@/components/store/page-banner";
import { QuoteForm } from "@/components/store/quote-form";
import { ETSY } from "@/lib/etsy-catalog";
import { Mail, Phone, MapPin, Clock, MessageSquare } from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    title: "Email Us",
    value: "craftlynstudio@gmail.com",
    href: "mailto:craftlynstudio@gmail.com",
    desc: "We respond within 24 hours",
  },
  {
    icon: Phone,
    title: "Call Us",
    value: "+1 469 754 1570",
    href: "tel:+14697541570",
    desc: "Mon–Fri, 9am–6pm CST",
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Texas, USA",
    href: null,
    desc: "Shipping worldwide",
  },
  {
    icon: Clock,
    title: "Response Time",
    value: "Within 24 hours",
    href: null,
    desc: "For quotes and inquiries",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageBanner
        label="Get In Touch"
        title="Contact Us"
        description="Have a question about your order or need a custom quote? We're here to help."
        image={ETSY.embroideredKeychains}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <h2 className="font-display text-2xl font-bold">Contact Information</h2>
              <p className="mt-2 text-muted">
                Reach out directly or fill out the quote form and we&apos;ll get back to you
                with a free digital proof.
              </p>
              <div className="mt-8 space-y-4">
                {contactInfo.map((item) => {
                  const Icon = item.icon;
                  const content = (
                    <div className="flex gap-4 rounded-2xl border border-border bg-card p-5 transition-shadow hover:shadow-md">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted">{item.title}</p>
                        <p className="font-semibold text-foreground">{item.value}</p>
                        <p className="text-xs text-muted">{item.desc}</p>
                      </div>
                    </div>
                  );
                  return item.href ? (
                    <a key={item.title} href={item.href} className="block">
                      {content}
                    </a>
                  ) : (
                    <div key={item.title}>{content}</div>
                  );
                })}
              </div>

              <div className="mt-8 rounded-2xl bg-secondary p-6 text-white">
                <MessageSquare className="h-8 w-8 text-accent" />
                <h3 className="mt-3 font-display text-lg font-semibold">Need a Quick Quote?</h3>
                <p className="mt-1 text-sm text-white/70">
                  Use the form to describe your project — product type, quantity, and design details.
                </p>
                <Link
                  href="/quote"
                  className="mt-4 inline-block text-sm font-semibold text-accent hover:underline"
                >
                  Go to Quote Page →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-3">
              <div className="rounded-2xl border border-border bg-card p-8 shadow-sm sm:p-10">
                <h2 className="font-display text-2xl font-bold">Send Us a Message</h2>
                <p className="mt-1 text-sm text-muted">
                  Fill out the form below and we&apos;ll respond with a custom quote within 24 hours.
                </p>
                <div className="mt-8">
                  <QuoteForm />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
