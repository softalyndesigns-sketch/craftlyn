import {
  LayoutDashboard,
  Package,
  FolderTree,
  ShoppingCart,
  Users,
  Star,
  MessageSquare,
  Settings,
  BarChart3,
  type LucideIcon,
} from "lucide-react";

export interface AdminNavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  badgeKey?: "pendingReviews" | "newQuotes" | "pendingOrders";
}

export interface AdminNavGroup {
  title: string;
  items: AdminNavItem[];
}

export const adminNavGroups: AdminNavGroup[] = [
  {
    title: "Overview",
    items: [
      { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
      { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
    ],
  },
  {
    title: "Catalog",
    items: [
      { href: "/admin/products", label: "Products", icon: Package },
      { href: "/admin/categories", label: "Categories", icon: FolderTree },
    ],
  },
  {
    title: "Sales",
    items: [
      { href: "/admin/orders", label: "Orders", icon: ShoppingCart, badgeKey: "pendingOrders" },
      { href: "/admin/customers", label: "Customers", icon: Users },
    ],
  },
  {
    title: "Marketing",
    items: [
      { href: "/admin/reviews", label: "Reviews", icon: Star, badgeKey: "pendingReviews" },
      { href: "/admin/quotes", label: "Quote Requests", icon: MessageSquare, badgeKey: "newQuotes" },
    ],
  },
  {
    title: "Store",
    items: [{ href: "/admin/settings", label: "Settings", icon: Settings }],
  },
];

export const orderStatusColors: Record<string, string> = {
  PENDING: "bg-warning/15 text-warning",
  CONFIRMED: "bg-primary/15 text-primary",
  IN_PRODUCTION: "bg-secondary/15 text-secondary",
  SHIPPED: "bg-accent/20 text-foreground",
  DELIVERED: "bg-success/15 text-success",
  CANCELLED: "bg-danger/15 text-danger",
};
