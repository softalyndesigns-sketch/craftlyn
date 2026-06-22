"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Store, Shield } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: form.get("email"),
        password: form.get("password"),
      }),
    });
    if (res.ok) {
      router.push("/admin/dashboard");
    } else {
      setError("Invalid email or password");
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#1e293b] p-4">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl lg:grid-cols-2">
        <div className="hidden flex-col justify-between bg-gradient-to-br from-primary to-primary-dark p-10 text-white lg:flex">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 font-display text-lg font-bold">
              CS
            </div>
            <h1 className="mt-8 font-display text-3xl font-bold">Craftlyn Studio</h1>
            <p className="mt-3 text-white/80">
              Complete store management dashboard. Products, orders, customers, reviews, and more.
            </p>
          </div>
          <div className="space-y-3 text-sm text-white/70">
            <p className="flex items-center gap-2">
              <Store className="h-4 w-4" /> Product & category management
            </p>
            <p className="flex items-center gap-2">
              <Shield className="h-4 w-4" /> Secure admin access
            </p>
          </div>
        </div>

        <div className="p-8 sm:p-10">
          <h2 className="font-display text-2xl font-bold text-foreground">Sign In</h2>
          <p className="mt-2 text-sm text-muted">Access your store admin panel</p>
          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <Input
              label="Email"
              name="email"
              type="email"
              required
              defaultValue="admin@craftlynstudio.com"
            />
            <Input label="Password" name="password" type="password" required />
            {error && <p className="text-sm text-danger">{error}</p>}
            <Button type="submit" size="lg" className="w-full" disabled={loading}>
              {loading ? "Signing in..." : "Sign In to Dashboard"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
