import React from "react";
import { scaleByPeriod, type BusinessReportRow, type ReportPeriod } from "./ReportsStatsRow";

interface ReportsBreakdownBarsProps {
  rows: BusinessReportRow[];
  period: ReportPeriod;
}

export const ReportsBreakdownBars: React.FC<ReportsBreakdownBarsProps> = ({
  rows,
  period,
}) => {
  const maxRevenue = Math.max(
    1,
    ...rows.map((r) => scaleByPeriod(r.posSales + r.serviceRevenue, period))
  );

  return (
    <div className="bg-surface-card border border-border-subtle rounded-xl p-4 sm:p-5 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="font-display font-semibold text-sm text-text-primary">
            Revenue vs. Cost Comparison
          </h3>
          <p className="text-xs text-text-muted">
            Visual comparison across active business workspaces.
          </p>
        </div>
        <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-surface-canvas border border-border-subtle text-text-secondary">
          {period}
        </span>
      </div>

      <div className="space-y-3.5">
        {rows.map((row) => {
          const revenue = scaleByPeriod(
            row.posSales + row.serviceRevenue,
            period
          );
          const cost = scaleByPeriod(
            row.cogs + row.operatingExpenses,
            period
          );
          const profit = revenue - cost;
          const revPct = Math.min(100, Math.round((revenue / maxRevenue) * 100));
          const costPct = Math.min(100, Math.round((cost / maxRevenue) * 100));

          return (
            <div key={row.businessId} className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="font-medium text-text-primary">
                  {row.businessName}{" "}
                  <span className="font-mono text-[10px] text-text-muted">
                    ({row.code})
                  </span>
                </div>
                <div className="flex items-center gap-3 font-mono text-[11px]">
                  <span className="text-status-paid-text">
                    Rev ৳{revenue.toLocaleString("en-US")}
                  </span>
                  <span className="text-status-danger-text">
                    Cost ৳{cost.toLocaleString("en-US")}
                  </span>
                  <span
                    className={
                      profit >= 0
                        ? "text-brand-primary font-semibold"
                        : "text-status-danger-text font-semibold"
                    }
                  >
                    Net {profit < 0 ? "-" : ""}৳
                    {Math.abs(profit).toLocaleString("en-US")}
                  </span>
                </div>
              </div>

              <div className="h-2.5 w-full rounded-full bg-surface-canvas overflow-hidden flex">
                <div
                  className="bg-brand-primary h-full transition-all"
                  style={{ width: `${revPct}%` }}
                />
              </div>
              <div className="h-1.5 w-full rounded-full bg-surface-canvas overflow-hidden">
                <div
                  className="bg-status-danger-text/70 h-full transition-all"
                  style={{ width: `${costPct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
