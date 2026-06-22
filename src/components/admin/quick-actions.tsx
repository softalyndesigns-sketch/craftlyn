import Link from "next/link";
import { Plus, Package, ShoppingCart, MessageSquare, FolderTree } from "lucide-react";

const actions = [
  { href: "/admin/products/new", label: "Add Product", icon: Plus },
  { href: "/admin/products", label: "Manage Products", icon: Package },
  { href: "/admin/orders", label: "View Orders", icon: ShoppingCart },
  { href: "/admin/quotes", label: "Quote Requests", icon: MessageSquare },
  { href: "/admin/categories", label: "Categories", icon: FolderTree },
];

export function QuickActions() {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {actions.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          className="flex items-center gap-3 rounded-xl border border-border bg-background px-4 py-3 text-sm font-medium transition-colors hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
        >
          <Icon className="h-4 w-4 shrink-0 text-primary" />
          {label}
        </Link>
      ))}
    </div>
  );
}
