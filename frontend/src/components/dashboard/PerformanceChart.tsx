import React, { useMemo } from "react";
import { formatBDT, type DashboardPeriod, type SeriesPoint } from "./dashboardMetrics";

interface PerformanceChartProps {
  period: DashboardPeriod;
  series: SeriesPoint[];
}

export const PerformanceChart: React.FC<PerformanceChartProps> = ({ period, series }) => {
  const maxChartVal = useMemo(
    () => Math.max(1, ...series.map((d) => Math.max(d.sales, d.purchase, d.service))),
    [series]
  );

  return (
    <section className="xl:col-span-2 bg-surface-card border border-border-subtle rounded-xl p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
        <div>
          <h2 className="font-display font-semibold text-base text-text-primary">
            Sales vs Purchase vs Service
          </h2>
          <p className="text-xs text-text-muted">Overview for selected workspace ({period})</p>
        </div>
        <div className="flex items-center gap-4 text-xs text-text-secondary">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-brand-primary" />
            Sales
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-brand-gradient-end" />
            Service
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            Purchase
          </span>
        </div>
      </div>

      <div
        style={{ gridTemplateColumns: `repeat(${series.length}, minmax(0, 1fr))` }}
        className="grid gap-3 items-end h-52 pt-4 border-b border-border-subtle pb-2"
      >
        {series.map((d) => (
          <div key={d.label} className="flex flex-col items-center h-full justify-end gap-1">
            <div className="w-full flex items-end justify-center gap-1 h-40">
              <div
                title={`Sales: ${formatBDT(d.sales)}`}
                style={{ height: `${d.sales > 0 ? Math.max(8, (d.sales / maxChartVal) * 100) : 0}%` }}
                className="w-2.5 rounded-t bg-brand-primary"
              />
              <div
                title={`Service: ${formatBDT(d.service)}`}
                style={{ height: `${d.service > 0 ? Math.max(8, (d.service / maxChartVal) * 100) : 0}%` }}
                className="w-2.5 rounded-t bg-brand-gradient-end"
              />
              <div
                title={`Purchase: ${formatBDT(d.purchase)}`}
                style={{ height: `${d.purchase > 0 ? Math.max(8, (d.purchase / maxChartVal) * 100) : 0}%` }}
                className="w-2.5 rounded-t bg-slate-300"
              />
            </div>
            <span className="text-[11px] text-text-muted">{d.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
};
