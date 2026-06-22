import Link from "next/link";
import { Mail, Phone } from "lucide-react";

const footerLinks = {
  shop: [
    { href: "/products", label: "All Products" },
    { href: "/services", label: "Services" },
    { href: "/quote", label: "Get a Quote" },
  ],
  company: [
    { href: "/about", label: "About Us" },
    { href: "/gallery", label: "Gallery" },
    { href: "/contact", label: "Contact" },
  ],
};

export function StoreFooter() {
  return (
    <footer className="border-t border-border bg-secondary text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="font-display text-xl font-bold text-accent">Craftlyn Studio</h3>
            <p className="mt-2 text-sm text-white/70">
              Custom Patches & Keychains Manufacturer. Premium quality, free digital proof,
              worldwide shipping.
            </p>
          </div>
          <div>
            <h4 className="font-semibold">Shop</h4>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              {footerLinks.shop.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-accent">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold">Company</h4>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-accent">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold">Contact</h4>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0" />
                <a href="mailto:craftlynstudio@gmail.com" className="hover:text-accent">
                  craftlynstudio@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0" />
                <a href="tel:+14697541570" className="hover:text-accent">
                  +1 469 754 1570
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-sm text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Craftlyn Studio. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <p>
              Developed by{" "}
              <a
                href="https://softalyn.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-white/70 hover:text-accent"
              >
                Softalyn
              </a>
            </p>
            <Link href="/admin" className="hover:text-white/70">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
