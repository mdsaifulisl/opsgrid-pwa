import React from "react";
import { Building2 } from "lucide-react";
import {
  scaleByPeriod,
  type BusinessReportRow,
  type ReportPeriod,
} from "./ReportsStatsRow";

interface ReportsBusinessTableProps {
  rows: BusinessReportRow[];
  period: ReportPeriod;
}

export const ReportsBusinessTable: React.FC<ReportsBusinessTableProps> = ({
  rows,
  period,
}) => {
  if (rows.length === 0) {
    return (
      <div className="bg-surface-card border border-border-subtle rounded-xl py-12 text-center text-sm text-text-muted">
        No business report data available for this selection.
      </div>
    );
  }

  return (
    <>
      {/* Mobile Card View */}
      <div className="grid grid-cols-1 gap-3 md:hidden">
        {rows.map((r) => {
          const pos = scaleByPeriod(r.posSales, period);
          const srv = scaleByPeriod(r.serviceRevenue, period);
          const revenue = pos + srv;
          const cost = scaleByPeriod(r.cogs + r.operatingExpenses, period);
          const net = revenue - cost;
          const recv = scaleByPeriod(r.receivableDue, period);
          const pay = scaleByPeriod(r.payableDue, period);

          return (
            <div
              key={r.businessId}
              className="bg-surface-card border border-border-subtle rounded-xl p-4 space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-display font-semibold text-sm text-text-primary flex items-center gap-1.5">
                    <Building2 className="h-4 w-4 text-brand-primary shrink-0" />
                    {r.businessName}
                  </div>
                  <div className="text-[11px] font-mono text-text-muted mt-0.5">
                    {r.code} • POS ৳{pos.toLocaleString("en-US")} + Service ৳
                    {srv.toLocaleString("en-US")}
                  </div>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                    net >= 0
                      ? "bg-status-paid-bg text-status-paid-text"
                      : "bg-status-danger-bg text-status-danger-text"
                  }`}
                >
                  {net >= 0 ? "+" : "-"}৳{Math.abs(net).toLocaleString("en-US")}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 py-2.5 border-y border-border-subtle text-center text-xs">
                <div>
                  <div className="text-[10px] text-text-muted uppercase">
                    Revenue
                  </div>
                  <div className="font-semibold text-text-primary mt-0.5">
                    ৳{revenue.toLocaleString("en-US")}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-text-muted uppercase">
                    Receivable
                  </div>
                  <div className="font-semibold text-status-paid-text mt-0.5">
                    ৳{recv.toLocaleString("en-US")}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-text-muted uppercase">
                    Payable
                  </div>
                  <div className="font-semibold text-status-danger-text mt-0.5">
                    ৳{pay.toLocaleString("en-US")}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block bg-surface-card border border-border-subtle rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border-subtle bg-surface-canvas/70 text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                <th className="py-3 px-4">Business</th>
                <th className="py-3 px-4 text-right">POS Sales</th>
                <th className="py-3 px-4 text-right">Service Rev.</th>
                <th className="py-3 px-4 text-right">COGS + Exp.</th>
                <th className="py-3 px-4 text-right">Net Profit</th>
                <th className="py-3 px-4 text-right">Receivable</th>
                <th className="py-3 px-4 text-right">Payable</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle text-xs">
              {rows.map((r) => {
                const pos = scaleByPeriod(r.posSales, period);
                const srv = scaleByPeriod(r.serviceRevenue, period);
                const cost = scaleByPeriod(
                  r.cogs + r.operatingExpenses,
                  period
                );
                const net = pos + srv - cost;
                const recv = scaleByPeriod(r.receivableDue, period);
                const pay = scaleByPeriod(r.payableDue, period);

                return (
                  <tr
                    key={r.businessId}
                    className="hover:bg-surface-canvas/40 transition"
                  >
                    <td className="py-3 px-4 whitespace-nowrap">
                      <div className="font-medium text-text-primary">
                        {r.businessName}
                      </div>
                      <div className="text-[10px] font-mono text-text-muted">
                        {r.code}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap text-text-secondary">
                      ৳{pos.toLocaleString("en-US")}
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap text-text-secondary">
                      ৳{srv.toLocaleString("en-US")}
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap text-status-danger-text">
                      ৳{cost.toLocaleString("en-US")}
                    </td>
                    <td
                      className={`py-3 px-4 text-right font-semibold whitespace-nowrap ${
                        net >= 0
                          ? "text-status-paid-text"
                          : "text-status-danger-text"
                      }`}
                    >
                      {net >= 0 ? "+" : "-"}৳
                      {Math.abs(net).toLocaleString("en-US")}
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap text-text-primary">
                      ৳{recv.toLocaleString("en-US")}
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap text-text-primary">
                      ৳{pay.toLocaleString("en-US")}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};
