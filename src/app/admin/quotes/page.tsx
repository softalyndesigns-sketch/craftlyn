"use client";

import { useEffect, useState } from "react";
import { AdminHeader } from "@/components/admin/header";
import { AdminTopBar } from "@/components/admin/sidebar";
import { Select } from "@/components/ui/select";

interface Quote {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  productType: string;
  quantity: number | null;
  message: string | null;
  status: string;
  createdAt: string;
}

const statusOptions = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "quoted", label: "Quoted" },
  { value: "closed", label: "Closed" },
];

export default function AdminQuotesPage() {
  const [quotes, setQuotes] = useState<Quote[]>([]);

  useEffect(() => {
    fetch("/api/admin/quotes")
      .then((r) => r.json())
      .then(setQuotes);
  }, []);

  async function updateStatus(id: string, status: string) {
    await fetch("/api/admin/quotes", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    setQuotes(quotes.map((q) => (q.id === id ? { ...q, status } : q)));
  }

  return (
    <div>
      <AdminTopBar title="Quote Requests" />
      <AdminHeader title="Quote Requests" description="Manage customer quote inquiries" />

      <div className="space-y-4">
        {quotes.map((quote) => (
          <div key={quote.id} className="rounded-xl border border-border bg-card p-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-medium">{quote.name}</p>
                <p className="text-sm text-muted">
                  <a href={`mailto:${quote.email}`} className="hover:text-primary">{quote.email}</a>
                  {quote.phone && ` · ${quote.phone}`}
                </p>
                <p className="mt-2 text-sm">
                  <span className="font-medium">Product:</span> {quote.productType.replace(/-/g, " ")}
                  {quote.quantity && ` · Qty: ${quote.quantity}`}
                </p>
                {quote.message && (
                  <p className="mt-2 rounded-lg bg-border/30 p-3 text-sm text-muted">{quote.message}</p>
                )}
                <p className="mt-2 text-xs text-muted">
                  {new Date(quote.createdAt).toLocaleString()}
                </p>
              </div>
              <Select
                value={quote.status}
                onChange={(e) => updateStatus(quote.id, e.target.value)}
                options={statusOptions}
              />
            </div>
          </div>
        ))}
        {quotes.length === 0 && <p className="text-muted">No quote requests yet.</p>}
      </div>
    </div>
  );
}
