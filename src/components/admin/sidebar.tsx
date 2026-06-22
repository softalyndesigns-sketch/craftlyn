"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LogOut,
  Menu,
  X,
  ExternalLink,
  Store,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { adminNavGroups } from "@/lib/admin-nav";

interface AdminSidebarProps {
  adminName: string;
  badges?: {
    pendingReviews: number;
    newQuotes: number;
    pendingOrders: number;
  };
}

export function AdminSidebar({ adminName, badges }: AdminSidebarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.href = "/admin/login";
  }

  function getBadge(key?: string) {
    if (!badges || !key) return 0;
    return badges[key as keyof typeof badges] ?? 0;
  }

  const sidebar = (
    <div className="flex h-full flex-col bg-[#1e293b] text-white">
      <div className="border-b border-white/10 p-5">
        <Link href="/admin/dashboard" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary font-display text-sm font-bold">
            CS
          </div>
          <div>
            <p className="font-display text-lg font-bold leading-tight">Craftlyn</p>
            <p className="text-[11px] uppercase tracking-widest text-white/50">Store Admin</p>
          </div>
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {adminNavGroups.map((group) => (
          <div key={group.title} className="mb-5">
            <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.15em] text-white/40">
              {group.title}
            </p>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active =
                  pathname === item.href ||
                  (item.href !== "/admin/dashboard" && pathname.startsWith(item.href));
                const badge = getBadge(item.badgeKey);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                      active
                        ? "bg-primary text-white shadow-lg shadow-primary/20"
                        : "text-white/70 hover:bg-white/10 hover:text-white"
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="flex-1">{item.label}</span>
                    {badge > 0 && (
                      <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-danger px-1.5 text-[10px] font-bold text-white">
                        {badge > 99 ? "99+" : badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-white/10 p-4">
        <div className="mb-3 rounded-lg bg-white/5 px-3 py-2.5">
          <p className="text-xs text-white/50">Logged in as</p>
          <p className="truncate text-sm font-medium">{adminName}</p>
        </div>
        <Link
          href="/"
          target="_blank"
          className="mb-2 flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-white/70 hover:bg-white/10 hover:text-white"
        >
          <ExternalLink className="h-4 w-4" />
          View Storefront
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-white/70 hover:bg-danger/20 hover:text-red-300 cursor-pointer"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <>
      <button
        type="button"
        className="fixed left-4 top-4 z-50 rounded-lg bg-[#1e293b] p-2.5 text-white shadow-lg lg:hidden"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle sidebar"
      >
        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      <aside className="hidden w-64 shrink-0 lg:block">{sidebar}</aside>

      {mobileOpen && (
        <aside className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setMobileOpen(false)} />
          <div className="relative h-full w-64 shadow-2xl">{sidebar}</div>
        </aside>
      )}
    </>
  );
}

export function AdminTopBar({ title }: { title?: string }) {
  return (
    <div className="mb-6 flex items-center justify-between rounded-2xl border border-border bg-card px-5 py-3 shadow-sm">
      <div className="flex items-center gap-2 text-sm text-muted">
        <Store className="h-4 w-4 text-primary" />
        <span>Craftlyn Studio</span>
        {title && (
          <>
            <span>/</span>
            <span className="font-medium text-foreground">{title}</span>
          </>
        )}
      </div>
      <Link
        href="/"
        target="_blank"
        className="hidden items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted hover:border-primary/30 hover:text-primary sm:inline-flex"
      >
        <ExternalLink className="h-3.5 w-3.5" />
        Visit Store
      </Link>
    </div>
  );
}
