import { redirect } from "next/navigation";
import Link from "next/link";
import { getSession } from "@/lib/auth";
import { getAnalyticsStats } from "@/lib/admin-stats";
import { AdminHeader } from "@/components/admin/header";
import { AdminTopBar } from "@/components/admin/sidebar";
import { DashboardWidget } from "@/components/admin/dashboard-widget";
import { SalesChart } from "@/components/admin/sales-chart";
import { StatCard } from "@/components/admin/stat-card";
import { formatPrice } from "@/lib/utils";
import { DollarSign, ShoppingCart, Package, Users } from "lucide-react";

export default async function AdminAnalyticsPage() {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  const stats = await getAnalyticsStats();

  return (
    <div>
      <AdminTopBar title="Analytics" />
      <AdminHeader
        title="Analytics & Reports"
        description="Store performance and breakdowns"
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Revenue" value={formatPrice(stats.totalRevenue)} icon={DollarSign} />
        <StatCard label="Total Orders" value={stats.orderCount} icon={ShoppingCart} />
        <StatCard label="Products" value={stats.productCount} icon={Package} />
        <StatCard label="Customers" value={stats.customerCount} icon={Users} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <DashboardWidget title="7-Day Sales">
          <SalesChart data={stats.salesByDay} />
        </DashboardWidget>

        <DashboardWidget title="Orders by Status">
          <ul className="space-y-3">
            {stats.ordersByStatus.map((item) => (
              <li key={item.status} className="flex items-center justify-between">
                <span className="text-sm font-medium capitalize">
                  {item.status.replace(/_/g, " ").toLowerCase()}
                </span>
                <span className="rounded-full bg-primary/10 px-3 py-0.5 text-sm font-bold text-primary">
                  {item._count}
                </span>
              </li>
            ))}
            {stats.ordersByStatus.length === 0 && (
              <p className="text-sm text-muted">No orders yet.</p>
            )}
          </ul>
        </DashboardWidget>

        <DashboardWidget title="Quote Requests by Status">
          <ul className="space-y-3">
            {stats.quotesByStatus.map((item) => (
              <li key={item.status} className="flex items-center justify-between">
                <span className="text-sm font-medium capitalize">{item.status}</span>
                <span className="rounded-full bg-secondary/10 px-3 py-0.5 text-sm font-bold text-secondary">
                  {item._count}
                </span>
              </li>
            ))}
            {stats.quotesByStatus.length === 0 && (
              <p className="text-sm text-muted">No quotes yet.</p>
            )}
          </ul>
        </DashboardWidget>

        <DashboardWidget title="Products by Category">
          <ul className="space-y-3">
            {stats.categoryBreakdown.map((cat) => (
              <li key={cat.id} className="flex items-center justify-between">
                <Link
                  href="/admin/products"
                  className="text-sm font-medium hover:text-primary"
                >
                  {cat.name}
                </Link>
                <span className="text-sm text-muted">{cat._count.products} products</span>
              </li>
            ))}
          </ul>
        </DashboardWidget>
      </div>
    </div>
  );
}
