import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface DashboardWidgetProps {
  title: string;
  description?: string;
  href?: string;
  hrefLabel?: string;
  children: React.ReactNode;
}

export function DashboardWidget({
  title,
  description,
  href,
  hrefLabel = "View all",
  children,
}: DashboardWidgetProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <div className="flex items-start justify-between border-b border-border bg-border/20 px-5 py-4">
        <div>
          <h3 className="font-display text-lg font-semibold">{title}</h3>
          {description && <p className="mt-0.5 text-xs text-muted">{description}</p>}
        </div>
        {href && (
          <Link
            href={href}
            className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
          >
            {hrefLabel}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}
