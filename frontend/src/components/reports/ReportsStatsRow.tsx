/* eslint-disable react-refresh/only-export-components */
import React from "react";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Wrench,
} from "lucide-react";

export type ReportPeriod = "WEEKLY" | "MONTHLY" | "YEARLY";

export interface BusinessReportRow {
  businessId: string;
  businessName: string;
  code: string;
  posSales: number;
  serviceRevenue: number;
  cogs: number;
  operatingExpenses: number;
  collectedCash: number;
  receivableDue: number;
  payableDue: number;
  ticketCount: number;
  invoiceCount: number;
}

interface ReportsStatsRowProps {
  rows: BusinessReportRow[];
  period: ReportPeriod;
}

const periodMultiplier: Record<ReportPeriod, number> = {
  WEEKLY: 0.25,
  MONTHLY: 1,
  YEARLY: 11.4,
};

export const scaleByPeriod = (amount: number, period: ReportPeriod) =>
  Math.round(amount * periodMultiplier[period]);

export const ReportsStatsRow: React.FC<ReportsStatsRowProps> = ({
  rows,
  period,
}) => {
  const grossSales = rows.reduce(
    (sum, r) => sum + scaleByPeriod(r.posSales + r.serviceRevenue, period),
    0
  );
  const totalOutflow = rows.reduce(
    (sum, r) =>
      sum + scaleByPeriod(r.cogs + r.operatingExpenses, period),
    0
  );
  const netProfit = grossSales - totalOutflow;
  const totalJobs = rows.reduce(
    (sum, r) => sum + Math.max(1, Math.round(r.ticketCount * periodMultiplier[period])),
    0
  );
  const totalInvoices = rows.reduce(
    (sum, r) => sum + Math.max(1, Math.round(r.invoiceCount * periodMultiplier[period])),
    0
  );

  const periodLabel =
    period === "WEEKLY"
      ? "Last 7 days"
      : period === "MONTHLY"
        ? "Current month"
        : "Year to date";

  const cards = [
    {
      label: "Gross Revenue",
      value: `৳${grossSales.toLocaleString("en-US")}`,
      sub: `${periodLabel} • ${totalInvoices} sales`,
      icon: TrendingUp,
      tone: "text-status-paid-text bg-status-paid-bg",
    },
    {
      label: "COGS + Expenses",
      value: `৳${totalOutflow.toLocaleString("en-US")}`,
      sub: `${periodLabel} outflows`,
      icon: TrendingDown,
      tone: "text-status-danger-text bg-status-danger-bg",
    },
    {
      label: "Net Profit (Est.)",
      value: `${netProfit < 0 ? "-" : ""}৳${Math.abs(netProfit).toLocaleString("en-US")}`,
      sub:
        grossSales > 0
          ? `${Math.round((netProfit / grossSales) * 100)}% margin`
          : "0% margin",
      icon: DollarSign,
      tone: "text-brand-primary bg-brand-soft",
    },
    {
      label: "Service Volume",
      value: totalJobs,
      sub: `${periodLabel} repair jobs`,
      icon: Wrench,
      tone: "text-text-primary bg-surface-canvas",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
      {cards.map((c) => {
        const Icon = c.icon;
        return (
          <div
            key={c.label}
            className="bg-surface-card border border-border-subtle rounded-xl p-4 flex items-start justify-between gap-3"
          >
            <div className="min-w-0">
              <div className="text-xs text-text-muted">{c.label}</div>
              <div className="font-display font-bold text-lg text-text-primary mt-1 truncate">
                {c.value}
              </div>
              <div className="text-[11px] text-text-secondary mt-0.5 truncate">
                {c.sub}
              </div>
            </div>
            <div
              className={`h-9 w-9 rounded-lg flex items-center justify-center shrink-0 ${c.tone}`}
            >
              <Icon className="h-4 w-4" />
            </div>
          </div>
        );
      })}
    </div>
  );
};
