"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { formatPrice } from "@/lib/utils";
import type { CartItem } from "@/lib/cart";

export default function CheckoutPage() {
  const router = useRouter();
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/cart")
      .then((r) => r.json())
      .then((d) => {
        setItems(d.items || []);
        setLoading(false);
      });
  }, []);

  const subtotal = items.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
  const shipping = subtotal > 500 ? 0 : 25;
  const total = subtotal + shipping;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    const form = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: form.get("customerName"),
          customerEmail: form.get("customerEmail"),
          customerPhone: form.get("customerPhone"),
          shippingAddress: form.get("shippingAddress"),
          shippingCity: form.get("shippingCity"),
          shippingState: form.get("shippingState"),
          shippingZip: form.get("shippingZip"),
          shippingCountry: form.get("shippingCountry") || "US",
          notes: form.get("notes"),
          items,
          subtotal,
          shippingCost: shipping,
          total,
        }),
      });
      if (!res.ok) throw new Error("Order failed");
      const data = await res.json();
      router.push(`/order-confirmation?order=${data.orderNumber}`);
    } catch {
      setError("Failed to place order. Please try again.");
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
        <div className="mx-auto max-w-4xl px-4 py-12 text-muted">Loading...</div>
    );
  }

  if (items.length === 0) {
    return (
        <div className="mx-auto max-w-4xl px-4 py-12 text-center">
          <p className="text-muted">Your cart is empty.</p>
          <Button className="mt-4" onClick={() => router.push("/products")}>
            Browse Products
          </Button>
        </div>
    );
  }

  return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-bold">Checkout</h1>
        <form onSubmit={handleSubmit} className="mt-8 grid gap-8 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-3">
            <h2 className="font-display text-xl font-semibold">Shipping Information</h2>
            <Input label="Full Name *" name="customerName" required />
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Email *" name="customerEmail" type="email" required />
              <Input label="Phone" name="customerPhone" type="tel" />
            </div>
            <Input label="Address *" name="shippingAddress" required />
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="City *" name="shippingCity" required />
              <Input label="State" name="shippingState" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="ZIP Code *" name="shippingZip" required />
              <Input label="Country" name="shippingCountry" defaultValue="US" />
            </div>
            <Textarea label="Order Notes" name="notes" placeholder="Special instructions, artwork details..." />
          </div>

          <div className="lg:col-span-2">
            <div className="rounded-xl border border-border bg-card p-6">
              <h2 className="font-display text-xl font-semibold">Order Summary</h2>
              <ul className="mt-4 space-y-2 text-sm">
                {items.map((item, i) => (
                  <li key={i} className="flex justify-between">
                    <span className="text-muted">
                      {item.productName} × {item.quantity}
                    </span>
                    <span>{formatPrice(item.unitPrice * item.quantity)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted">Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Shipping</span>
                  <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-primary">{formatPrice(total)}</span>
                </div>
              </div>
              {error && <p className="mt-4 text-sm text-danger">{error}</p>}
              <Button type="submit" size="lg" className="mt-6 w-full" disabled={submitting}>
                {submitting ? "Placing Order..." : "Place Order"}
              </Button>
            </div>
          </div>
        </form>
      </div>
  );
}
