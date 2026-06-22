import { cn } from "@/lib/utils";
import { orderStatusColors } from "@/lib/admin-nav";

export function StatusBadge({
  status,
  className,
}: {
  status: string;
  className?: string;
}) {
  const label = status.replace(/_/g, " ").toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold",
        orderStatusColors[status] ?? "bg-border text-muted",
        className
      )}
    >
      {label}
    </span>
  );
}
