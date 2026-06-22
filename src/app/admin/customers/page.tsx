"use client";

import { useEffect, useState } from "react";
import { AdminHeader } from "@/components/admin/header";
import { AdminTopBar } from "@/components/admin/sidebar";
import { formatPrice } from "@/lib/utils";
import { Mail, Phone, MapPin } from "lucide-react";

interface Customer {
  name: string;
  email: string;
  phone: string | null;
  orderCount: number;
  totalSpent: number;
  lastOrder: string;
  city: string;
  country: string;
}

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/customers")
      .then((r) => r.json())
      .then((data) => {
        setCustomers(data);
        setLoading(false);
      });
  }, []);

  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <AdminTopBar title="Customers" />
      <AdminHeader
        title="Customers"
        description={`${customers.length} customers from store orders`}
      />

      <div className="mb-6">
        <input
          type="search"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md rounded-xl border border-border bg-card px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>

      {loading ? (
        <p className="text-muted">Loading...</p>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-border bg-card py-16 text-center">
          <p className="text-muted">No customers found.</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((customer) => (
            <div
              key={customer.email}
              className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold">{customer.name}</h3>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
                    <Mail className="h-3.5 w-3.5" />
                    {customer.email}
                  </p>
                </div>
                <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-bold text-primary">
                  {customer.orderCount} {customer.orderCount === 1 ? "order" : "orders"}
                </span>
              </div>

              <div className="mt-4 space-y-1.5 text-sm text-muted">
                {customer.phone && (
                  <p className="flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5" />
                    {customer.phone}
                  </p>
                )}
                <p className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" />
                  {customer.city}, {customer.country}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                <div>
                  <p className="text-xs text-muted">Total spent</p>
                  <p className="font-display text-xl font-bold text-primary">
                    {formatPrice(customer.totalSpent)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted">Last order</p>
                  <p className="text-sm font-medium">
                    {new Date(customer.lastOrder).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
