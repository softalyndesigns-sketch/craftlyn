interface SalesChartProps {
  data: { label: string; value: number }[];
  maxValue?: number;
}

export function SalesChart({ data, maxValue }: SalesChartProps) {
  const max = maxValue ?? Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="flex h-48 items-end justify-between gap-2 pt-4">
      {data.map((point) => {
        const height = max > 0 ? Math.max((point.value / max) * 100, point.value > 0 ? 8 : 4) : 4;
        return (
          <div key={point.label} className="flex flex-1 flex-col items-center gap-2">
            <span className="text-xs font-medium text-muted">
              {point.value > 0 ? `$${point.value.toFixed(0)}` : "—"}
            </span>
            <div className="flex w-full flex-1 items-end">
              <div
                className="w-full rounded-t-lg bg-gradient-to-t from-primary to-primary-light transition-all"
                style={{ height: `${height}%`, minHeight: point.value > 0 ? "8px" : "4px" }}
              />
            </div>
            <span className="text-[10px] font-medium uppercase tracking-wide text-muted">
              {point.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
