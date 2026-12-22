import React from "react";
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  Scale,
} from "lucide-react";

export type FinanceEntryType = "INCOME" | "EXPENSE";
export type FinancePaymentChannel = "CASH" | "BKASH" | "CARD" | "BANK";

export interface FinanceLedgerEntry {
  id: string;
  businessId: string;
  date: string;
  type: FinanceEntryType;
  category: string;
  reference?: string;
  description: string;
  channel: FinancePaymentChannel;
  amount: number;
}

interface FinanceStatsRowProps {
  entries: FinanceLedgerEntry[];
  receivableDue: number;
  payableDue: number;
}

export const FinanceStatsRow: React.FC<FinanceStatsRowProps> = ({
  entries,
  receivableDue,
  payableDue,
}) => {
  const cashIn = entries
    .filter((e) => e.type === "INCOME")
    .reduce((sum, e) => sum + e.amount, 0);

  const cashOut = entries
    .filter((e) => e.type === "EXPENSE")
    .reduce((sum, e) => sum + e.amount, 0);

  const netCashflow = cashIn - cashOut;
  const netPosition = netCashflow + receivableDue - payableDue;

  const cards = [
    {
      label: "Cash In (Revenue)",
      value: `৳${cashIn.toLocaleString("en-US")}`,
      sub: `${entries.filter((e) => e.type === "INCOME").length} inflows`,
      icon: TrendingUp,
      tone: "text-status-paid-text bg-status-paid-bg",
    },
    {
      label: "Cash Out (Expenses)",
      value: `৳${cashOut.toLocaleString("en-US")}`,
      sub: `${entries.filter((e) => e.type === "EXPENSE").length} outflows`,
      icon: TrendingDown,
      tone: "text-status-danger-text bg-status-danger-bg",
    },
    {
      label: "Net Cashflow",
      value: `${netCashflow < 0 ? "-" : ""}৳${Math.abs(netCashflow).toLocaleString("en-US")}`,
      sub: "Inflow minus outflow",
      icon: Wallet,
      tone: "text-brand-primary bg-brand-soft",
    },
    {
      label: "Net Position (Est.)",
      value: `${netPosition < 0 ? "-" : ""}৳${Math.abs(netPosition).toLocaleString("en-US")}`,
      sub: `Recv ৳${receivableDue.toLocaleString("en-US")} • Pay ৳${payableDue.toLocaleString("en-US")}`,
      icon: Scale,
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
