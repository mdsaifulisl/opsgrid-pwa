import React from "react";
import { Receipt, Wallet, CheckCircle2, Clock } from "lucide-react";

export type PurchaseStatus = "PAID" | "PARTIAL" | "DUE";

export interface PurchaseLineItem {
  name: string;
  sku?: string;
  qty: number;
  unitCost: number;
}

export interface PurchaseBillItem {
  id: string;
  businessId: string;
  billNo: string;
  supplierId: string;
  supplierName: string;
  supplierPhone: string;
  date: string;
  items: PurchaseLineItem[];
  subtotal: number;
  discount: number;
  total: number;
  paid: number;
  due: number;
  status: PurchaseStatus;
  note?: string;
}

interface PurchaseStatsRowProps {
  bills: PurchaseBillItem[];
}

export const PurchaseStatsRow: React.FC<PurchaseStatsRowProps> = ({ bills }) => {
  const totalBills = bills.length;
  const totalAmount = bills.reduce((sum, b) => sum + b.total, 0);
  const totalPaid = bills.reduce((sum, b) => sum + b.paid, 0);
  const totalDue = bills.reduce((sum, b) => sum + b.due, 0);

  const stats = [
    { label: "Total Bills", value: totalBills, icon: Receipt },
    {
      label: "Purchase Volume",
      value: `৳${totalAmount.toLocaleString("en-US")}`,
      icon: Wallet,
    },
    {
      label: "Paid Amount",
      value: `৳${totalPaid.toLocaleString("en-US")}`,
      icon: CheckCircle2,
    },
    {
      label: "Payable Due",
      value: `৳${totalDue.toLocaleString("en-US")}`,
      icon: Clock,
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map(({ label, value, icon: Icon }) => (
        <div
          key={label}
          className="bg-surface-card border border-border-subtle rounded-xl p-4 flex items-center justify-between"
        >
          <div>
            <div className="text-xs text-text-muted">{label}</div>
            <div className="font-display font-bold text-xl text-text-primary mt-0.5">
              {value}
            </div>
          </div>
          <span className="p-2.5 rounded-lg bg-brand-soft text-brand-primary">
            <Icon className="h-4 w-4" />
          </span>
        </div>
      ))}
    </div>
  );
};
