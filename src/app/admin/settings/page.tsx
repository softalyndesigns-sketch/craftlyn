"use client";

import { useEffect, useState } from "react";
import { AdminHeader } from "@/components/admin/header";
import { AdminTopBar } from "@/components/admin/sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Save } from "lucide-react";

interface StoreSettings {
  storeName: string;
  storeEmail: string;
  storePhone: string;
  storeAddress: string;
  currency: string;
  defaultMoq: number;
  shippingNote: string;
}

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<StoreSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((r) => r.json())
      .then((data) => {
        setSettings(data);
        setLoading(false);
      });
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    setSaved(false);
    const res = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    setSaving(false);
    if (res.ok) {
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }
  }

  function update(field: keyof StoreSettings, value: string | number) {
    if (!settings) return;
    setSettings({ ...settings, [field]: value });
  }

  if (loading || !settings) {
    return <p className="text-muted">Loading settings...</p>;
  }

  return (
    <div>
      <AdminTopBar title="Settings" />
      <AdminHeader
        title="Store Settings"
        description="Configure your store details and defaults"
      />

      <form onSubmit={handleSubmit} className="max-w-3xl space-y-6">
        <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <h3 className="font-display text-lg font-semibold">General</h3>
          <p className="mt-1 text-sm text-muted">Basic store information</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Input
              label="Store Name"
              value={settings.storeName}
              onChange={(e) => update("storeName", e.target.value)}
              required
            />
            <Input
              label="Store Email"
              type="email"
              value={settings.storeEmail}
              onChange={(e) => update("storeEmail", e.target.value)}
              required
            />
            <Input
              label="Phone"
              value={settings.storePhone}
              onChange={(e) => update("storePhone", e.target.value)}
            />
            <Input
              label="Currency"
              value={settings.currency}
              onChange={(e) => update("currency", e.target.value)}
              required
            />
          </div>
          <div className="mt-4">
            <Textarea
              label="Store Address"
              value={settings.storeAddress}
              onChange={(e) => update("storeAddress", e.target.value)}
            />
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <h3 className="font-display text-lg font-semibold">Product Defaults</h3>
          <p className="mt-1 text-sm text-muted">Default values for new products</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Input
              label="Default MOQ"
              type="number"
              min={1}
              value={settings.defaultMoq}
              onChange={(e) => update("defaultMoq", Number(e.target.value))}
              required
            />
          </div>
          <div className="mt-4">
            <Textarea
              label="Shipping Note"
              value={settings.shippingNote}
              onChange={(e) => update("shippingNote", e.target.value)}
            />
          </div>
        </section>

        <div className="flex items-center gap-4">
          <Button type="submit" disabled={saving}>
            <Save className="h-4 w-4" />
            {saving ? "Saving..." : "Save Settings"}
          </Button>
          {saved && (
            <span className="text-sm font-medium text-success">Settings saved!</span>
          )}
        </div>
      </form>
    </div>
  );
}
