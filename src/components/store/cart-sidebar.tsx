"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Trash2, Minus, Plus, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import type { CartItem } from "@/lib/cart";

interface CartSidebarProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onItemsChange: (items: CartItem[]) => void;
}

export function CartSidebar({ open, onClose, items, onItemsChange }: CartSidebarProps) {
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  async function updateQuantity(index: number, quantity: number) {
    const res = await fetch("/api/cart", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ index, quantity }),
    });
    const data = await res.json();
    onItemsChange(data.items || []);
  }

  async function removeItem(index: number) {
    const res = await fetch("/api/cart", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ index }),
    });
    const data = await res.json();
    onItemsChange(data.items || []);
  }

  const subtotal = items.reduce((s, i) => s + i.unitPrice * i.quantity, 0);

  return (
    <>
      <div
        className={`fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
        aria-hidden={!open}
      />

      <aside
        className={`fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-card shadow-2xl transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!open}
        aria-label="Shopping cart"
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-primary" />
            <h2 className="font-display text-lg font-bold">
              Your Cart {items.length > 0 && `(${items.length})`}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-muted transition-colors hover:bg-border/50 hover:text-foreground cursor-pointer"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <ShoppingBag className="h-12 w-12 text-border" />
              <p className="mt-4 font-medium text-muted">Your cart is empty</p>
              <Link href="/products" onClick={onClose} className="mt-6">
                <Button>Browse Products</Button>
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item, index) => (
                <li
                  key={`${item.productId}-${item.variantId ?? "base"}-${index}`}
                  className="flex gap-3 rounded-xl border border-border bg-background p-3"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-border/30">
                    {item.image && (
                      <Image
                        src={item.image}
                        alt={item.productName}
                        fill
                        unoptimized
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <Link
                      href={`/products/${item.slug}`}
                      onClick={onClose}
                      className="line-clamp-2 text-sm font-medium hover:text-primary"
                    >
                      {item.productName}
                    </Link>
                    {item.variantName && (
                      <p className="mt-0.5 text-xs text-muted">{item.variantName}</p>
                    )}
                    <p className="mt-1 text-xs font-medium text-primary">
                      {formatPrice(item.unitPrice)} each
                    </p>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(index, Math.max(1, item.quantity - 10))
                          }
                          className="rounded border border-border p-1 cursor-pointer hover:bg-border/50"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-[2rem] text-center text-sm font-medium">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(index, item.quantity + 10)}
                          className="rounded border border-border p-1 cursor-pointer hover:bg-border/50"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold">
                          {formatPrice(item.unitPrice * item.quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeItem(index)}
                          className="text-muted hover:text-danger cursor-pointer"
                          aria-label="Remove item"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <span className="font-medium">Subtotal</span>
              <span className="text-xl font-bold text-primary">
                {formatPrice(subtotal)}
              </span>
            </div>
            <p className="mt-1 text-xs text-muted">
              Shipping calculated at checkout · Free digital proof included
            </p>
            <Link href="/checkout" onClick={onClose} className="mt-4 block">
              <Button size="lg" className="w-full">
                Proceed to Checkout
              </Button>
            </Link>
            <button
              type="button"
              onClick={onClose}
              className="mt-3 w-full text-center text-sm text-muted hover:text-primary cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
