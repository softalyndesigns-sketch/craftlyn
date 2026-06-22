import { redirect } from "next/navigation";
import Link from "next/link";
import { getSession } from "@/lib/auth";
import { getDashboardStats } from "@/lib/admin-stats";
import { AdminHeader } from "@/components/admin/header";
import { AdminTopBar } from "@/components/admin/sidebar";
import { StatCard } from "@/components/admin/stat-card";
import { DashboardWidget } from "@/components/admin/dashboard-widget";
import { SalesChart } from "@/components/admin/sales-chart";
import { QuickActions } from "@/components/admin/quick-actions";
import { StatusBadge } from "@/components/admin/status-badge";
import { formatPrice } from "@/lib/utils";
import {
  DollarSign,
  ShoppingCart,
  Package,
  Users,
  Star,
  MessageSquare,
  AlertTriangle,
  TrendingUp,
} from "lucide-react";

export default async function AdminDashboardPage() {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  const stats = await getDashboardStats();

  return (
    <div>
      <AdminTopBar title="Dashboard" />
      <AdminHeader
        title={`Welcome back, ${session.name}`}
        description="Here's what's happening in your store today."
      />

      {/* Welcome banner */}
      <div className="mb-6 overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-r from-primary/10 via-card to-accent/10 p-6 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              Store Overview
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold">
              Craftlyn Studio Dashboard
            </h2>
            <p className="mt-2 max-w-xl text-sm text-muted">
              Manage products, orders, customers, reviews, and quote requests — all in one place.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/admin/products/new"
              className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-primary-dark"
            >
              + Add Product
            </Link>
            <Link
              href="/admin/orders"
              className="rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-semibold hover:border-primary/30"
            >
              View Orders
            </Link>
          </div>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Revenue"
          value={formatPrice(stats.totalRevenue)}
          icon={DollarSign}
          href="/admin/analytics"
          trend={stats.todayRevenue > 0 ? `+${formatPrice(stats.todayRevenue)} today` : undefined}
          trendUp={stats.todayRevenue > 0}
        />
        <StatCard
          label="Orders"
          value={stats.orderCount}
          icon={ShoppingCart}
          href="/admin/orders"
          trend={stats.ordersToday > 0 ? `${stats.ordersToday} today` : undefined}
          trendUp={stats.ordersToday > 0}
        />
        <StatCard
          label="Products"
          value={`${stats.activeProducts}/${stats.productCount}`}
          icon={Package}
          href="/admin/products"
          trend="Active / Total"
        />
        <StatCard
          label="Customers"
          value={stats.customerCount}
          icon={Users}
          href="/admin/customers"
        />
      </div>

      {/* Alert row */}
      {(stats.pendingOrders > 0 || stats.pendingReviews > 0 || stats.newQuotes > 0) && (
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {stats.pendingOrders > 0 && (
            <Link
              href="/admin/orders"
              className="flex items-center gap-3 rounded-xl border border-warning/30 bg-warning/5 px-4 py-3 text-sm hover:bg-warning/10"
            >
              <ShoppingCart className="h-5 w-5 text-warning" />
              <span>
                <strong>{stats.pendingOrders}</strong> pending orders need attention
              </span>
            </Link>
          )}
          {stats.pendingReviews > 0 && (
            <Link
              href="/admin/reviews"
              className="flex items-center gap-3 rounded-xl border border-warning/30 bg-warning/5 px-4 py-3 text-sm hover:bg-warning/10"
            >
              <Star className="h-5 w-5 text-warning" />
              <span>
                <strong>{stats.pendingReviews}</strong> reviews awaiting approval
              </span>
            </Link>
          )}
          {stats.newQuotes > 0 && (
            <Link
              href="/admin/quotes"
              className="flex items-center gap-3 rounded-xl border border-warning/30 bg-warning/5 px-4 py-3 text-sm hover:bg-warning/10"
            >
              <MessageSquare className="h-5 w-5 text-warning" />
              <span>
                <strong>{stats.newQuotes}</strong> new quote requests
              </span>
            </Link>
          )}
        </div>
      )}

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        {/* Sales chart */}
        <div className="xl:col-span-2">
          <DashboardWidget
            title="Sales Overview"
            description="Revenue over the last 7 days"
            href="/admin/analytics"
          >
            <SalesChart data={stats.salesByDay} />
          </DashboardWidget>
        </div>

        <DashboardWidget title="Quick Actions" description="Common store tasks">
          <QuickActions />
        </DashboardWidget>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {/* Recent orders */}
        <div className="lg:col-span-2 xl:col-span-2">
          <DashboardWidget title="Recent Orders" href="/admin/orders">
            {stats.recentOrders.length === 0 ? (
              <p className="py-8 text-center text-sm text-muted">No orders yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted">
                      <th className="pb-3 pr-4 font-semibold">Order</th>
                      <th className="pb-3 pr-4 font-semibold">Customer</th>
                      <th className="pb-3 pr-4 font-semibold">Status</th>
                      <th className="pb-3 pr-4 font-semibold">Items</th>
                      <th className="pb-3 text-right font-semibold">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.recentOrders.map((order) => (
                      <tr key={order.id} className="border-b border-border/60 last:border-0">
                        <td className="py-3 pr-4">
                          <Link
                            href={`/admin/orders/${order.id}`}
                            className="font-mono font-medium text-primary hover:underline"
                          >
                            {order.orderNumber}
                          </Link>
                        </td>
                        <td className="py-3 pr-4">
                          <p className="font-medium">{order.customerName}</p>
                          <p className="text-xs text-muted">{order.customerEmail}</p>
                        </td>
                        <td className="py-3 pr-4">
                          <StatusBadge status={order.status} />
                        </td>
                        <td className="py-3 pr-4 text-muted">{order.items.length}</td>
                        <td className="py-3 text-right font-semibold">
                          {formatPrice(order.total)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </DashboardWidget>
        </div>

        {/* Top products */}
        <DashboardWidget title="Top Products" description="By units sold">
          {stats.topProducts.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted">No sales data yet.</p>
          ) : (
            <ul className="space-y-3">
              {stats.topProducts.map((item, i) => (
                <li key={item.productName} className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-xs font-bold text-primary">
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{item.productName}</p>
                    <p className="text-xs text-muted">{item._sum.quantity} units sold</p>
                  </div>
                  <TrendingUp className="h-4 w-4 shrink-0 text-success" />
                </li>
              ))}
            </ul>
          )}
        </DashboardWidget>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Pending reviews */}
        <DashboardWidget title="Pending Reviews" href="/admin/reviews">
          {stats.recentReviews.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted">All reviews approved.</p>
          ) : (
            <ul className="space-y-3">
              {stats.recentReviews.map((review) => (
                <li
                  key={review.id}
                  className="rounded-xl border border-border bg-background p-3"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">{review.customerName}</p>
                    <span className="text-xs text-accent">{"★".repeat(review.rating)}</span>
                  </div>
                  <p className="mt-1 text-xs text-muted">{review.product.name}</p>
                  <p className="mt-1 line-clamp-2 text-sm text-muted">{review.comment}</p>
                </li>
              ))}
            </ul>
          )}
        </DashboardWidget>

        {/* New quotes */}
        <DashboardWidget title="New Quote Requests" href="/admin/quotes">
          {stats.recentQuotes.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted">No new quotes.</p>
          ) : (
            <ul className="space-y-3">
              {stats.recentQuotes.map((quote) => (
                <li
                  key={quote.id}
                  className="rounded-xl border border-border bg-background p-3"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">{quote.name}</p>
                    <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                      {quote.productType.replace(/-/g, " ")}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-muted">{quote.email}</p>
                  {quote.quantity && (
                    <p className="mt-1 text-xs text-muted">Qty: {quote.quantity}</p>
                  )}
                </li>
              ))}
            </ul>
          )}
        </DashboardWidget>
      </div>

      {/* Low stock */}
      {stats.lowStockVariants.length > 0 && (
        <div className="mt-6">
          <DashboardWidget title="Low Stock Alert" href="/admin/products">
            <ul className="space-y-2">
              {stats.lowStockVariants.map((variant) => (
                <li
                  key={variant.id}
                  className="flex items-center gap-3 rounded-lg border border-warning/20 bg-warning/5 px-4 py-3 text-sm"
                >
                  <AlertTriangle className="h-4 w-4 text-warning" />
                  <span className="flex-1">
                    {variant.product.name} — {variant.name}
                  </span>
                  <span className="font-semibold text-warning">{variant.stock} left</span>
                </li>
              ))}
            </ul>
          </DashboardWidget>
        </div>
      )}
    </div>
  );
}
