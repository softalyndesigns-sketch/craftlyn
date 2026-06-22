"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, X, Phone } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useCart } from "./cart-provider";

const navLinks = [
  { href: "/", label: "Home", exact: true },
  { href: "/products", label: "Products", exact: false },
  { href: "/services", label: "Services", exact: false },
  { href: "/gallery", label: "Gallery", exact: true },
  { href: "/about", label: "About", exact: true },
  { href: "/contact", label: "Contact", exact: true },
];

function isActive(pathname: string, href: string, exact: boolean) {
  if (exact) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function StoreHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { itemCount, openCart } = useCart();

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-primary text-center text-xs font-medium text-white sm:text-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-2">
          <Phone className="hidden h-3.5 w-3.5 sm:block" />
          <span>Free Digital Proof on Every Order · 20 Piece MOQ · Worldwide Shipping</span>
          <Link href="/quote" className="ml-2 underline underline-offset-2 hover:text-accent">
            Get Quote →
          </Link>
        </div>
      </div>

      <div className="border-b border-border bg-card/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary font-display text-sm font-bold text-white">
              CS
            </div>
            <span className="font-display text-xl font-bold text-foreground sm:text-2xl">
              Craftlyn <span className="text-primary">Studio</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors xl:px-4",
                  isActive(pathname, link.href, link.exact)
                    ? "bg-primary/10 text-primary"
                    : "text-muted hover:bg-border/50 hover:text-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/quote"
              className="hidden rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-primary-dark hover:shadow-md sm:inline-block"
            >
              Get Quote
            </Link>
            <button
              type="button"
              onClick={openCart}
              className="relative rounded-lg p-2.5 text-foreground transition-colors hover:bg-border/50 cursor-pointer"
              aria-label={`Shopping cart${itemCount > 0 ? `, ${itemCount} products` : ""}`}
            >
              <ShoppingBag className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-xs font-bold text-white ring-2 ring-card">
                  {itemCount}
                </span>
              )}
            </button>
            <button
              type="button"
              className="rounded-lg p-2.5 lg:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="border-t border-border bg-card px-4 py-4 lg:hidden">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "block rounded-lg px-3 py-2.5 text-sm font-medium",
                  isActive(pathname, link.href, link.exact)
                    ? "bg-primary/10 text-primary"
                    : "text-muted hover:bg-border/50 hover:text-primary"
                )}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/quote"
              className="mt-2 block rounded-lg bg-primary px-4 py-2.5 text-center text-sm font-semibold text-white"
              onClick={() => setMobileOpen(false)}
            >
              Get Quote
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
