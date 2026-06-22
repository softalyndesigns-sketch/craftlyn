"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { CheckCircle, Send } from "lucide-react";

const productTypes = [
  { value: "embroidered-patch", label: "Embroidered Patch" },
  { value: "woven-patch", label: "Woven Patch" },
  { value: "pvc-patch", label: "PVC Patch" },
  { value: "chenille-patch", label: "Chenille Patch" },
  { value: "leather-patch", label: "Leather Patch" },
  { value: "pvc-keychain", label: "PVC Keychain" },
  { value: "embroidered-keychain", label: "Embroidered Keychain" },
];

interface QuoteFormProps {
  variant?: "default" | "hero";
  className?: string;
  onInteract?: () => void;
}

export function QuoteForm({
  variant = "default",
  className,
  onInteract,
}: QuoteFormProps) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const isHero = variant === "hero";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          phone: form.get("phone"),
          productType: form.get("productType"),
          quantity: form.get("quantity") ? Number(form.get("quantity")) : null,
          message: form.get("message"),
        }),
      });
      if (!res.ok) throw new Error("Failed to submit");
      setSuccess(true);
      (e.target as HTMLFormElement).reset();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div
        className={cn(
          "rounded-xl text-center",
          isHero
            ? "bg-success/10 p-5 text-success"
            : "rounded-lg bg-success/10 p-6 text-success"
        )}
      >
        <CheckCircle className="mx-auto h-8 w-8" />
        <p className="mt-2 font-medium">Quote request submitted!</p>
        <p className="mt-1 text-sm">We&apos;ll get back to you within 24 hours.</p>
        <Button
          variant="outline"
          size="sm"
          className="mt-4"
          onClick={() => setSuccess(false)}
        >
          Submit Another
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      onFocus={onInteract}
      className={cn(isHero ? "space-y-3" : "space-y-4", className)}
    >
      <div className={cn("grid gap-3", isHero ? "grid-cols-1 sm:grid-cols-2" : "gap-4 sm:grid-cols-2")}>
        <Input
          label="Name *"
          name="name"
          required
          placeholder="Your name"
          className={isHero ? "py-2 text-sm" : undefined}
        />
        <Input
          label="Email *"
          name="email"
          type="email"
          required
          placeholder="you@company.com"
          className={isHero ? "py-2 text-sm" : undefined}
        />
      </div>
      <div className={cn("grid gap-3", isHero ? "grid-cols-1 sm:grid-cols-2" : "gap-4 sm:grid-cols-2")}>
        <Input
          label="Phone"
          name="phone"
          type="tel"
          placeholder="+1 555 000 0000"
          className={isHero ? "py-2 text-sm" : undefined}
        />
        <Select
          label="Product Type *"
          name="productType"
          required
          options={[{ value: "", label: "Select product type" }, ...productTypes]}
          className={isHero ? "py-2 text-sm" : undefined}
        />
      </div>
      <Input
        label="Estimated Quantity"
        name="quantity"
        type="number"
        min={1}
        placeholder="e.g. 100"
        className={isHero ? "py-2 text-sm" : undefined}
      />
      <Textarea
        label="Project Details"
        name="message"
        rows={isHero ? 2 : undefined}
        placeholder="Design, size, colors, backing type..."
        className={isHero ? "min-h-[72px] py-2 text-sm resize-none" : undefined}
      />
      {error && <p className="text-sm text-danger">{error}</p>}
      <Button
        type="submit"
        size={isHero ? "md" : "lg"}
        className="w-full"
        disabled={loading}
      >
        {loading ? (
          "Submitting..."
        ) : (
          <>
            {isHero && <Send className="h-4 w-4" />}
            {isHero ? "GET FREE QUOTE" : "REQUEST QUOTE"}
          </>
        )}
      </Button>
    </form>
  );
}
