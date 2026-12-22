import React from "react";
import { Receipt, Wallet, AlertCircle, CheckCircle2 } from "lucide-react";

export type SalePaymentMethod = "CASH" | "BKASH" | "CARD" | "DUE";
export type SaleStatus = "PAID" | "PARTIAL" | "DUE";

export interface SaleLineItem {
  productId: string;
  name: string;
  sku: string;
  unit: string;
  qty: number;
  unitPrice: number;
}

export interface SaleInvoiceItem {
  id: string;
  businessId: string;
  invoiceNo: string;
  date: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  paymentMethod: SalePaymentMethod;
  status: SaleStatus;
  items: SaleLineItem[];
  subtotal: number;
  discount: number;
  total: number;
  paid: number;
  due: number;
  note?: string;
}

interface SalesStatsRowProps {
  sales: SaleInvoiceItem[];
}

export const SalesStatsRow: React.FC<SalesStatsRowProps> = ({ sales }) => {
  const totalInvoices = sales.length;
  const grossRevenue = sales.reduce((sum, s) => sum + s.total, 0);
  const collectedAmount = sales.reduce((sum, s) => sum + s.paid, 0);
  const outstandingDue = sales.reduce((sum, s) => sum + s.due, 0);

  const cards = [
    {
      label: "Total Sales",
      value: `৳${grossRevenue.toLocaleString("en-US")}`,
      sub: `${totalInvoices} invoices`,
      icon: Receipt,
      tone: "text-brand-primary bg-brand-soft",
    },
    {
      label: "Collected Cash",
      value: `৳${collectedAmount.toLocaleString("en-US")}`,
      sub: "Received payments",
      icon: CheckCircle2,
      tone: "text-status-paid-text bg-status-paid-bg",
    },
    {
      label: "Customer Due",
      value: `৳${outstandingDue.toLocaleString("en-US")}`,
      sub: `${sales.filter((s) => s.due > 0).length} pending bills`,
      icon: AlertCircle,
      tone: "text-status-danger-text bg-status-danger-bg",
    },
    {
      label: "Avg. Ticket",
      value: `৳${
        totalInvoices > 0
          ? Math.round(grossRevenue / totalInvoices).toLocaleString("en-US")
          : 0
      }`,
      sub: "Per invoice",
      icon: Wallet,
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
