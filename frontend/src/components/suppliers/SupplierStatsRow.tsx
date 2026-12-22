import React from "react";
import { Truck, CheckCircle2, Clock, Wallet } from "lucide-react";

export interface SupplierItem {
  id: string;
  businessId: string;
  name: string;
  contactPerson?: string;
  phone: string;
  email?: string;
  address?: string;
  totalPurchased: number;
  totalPayable: number;
  ordersCount: number;
  lastOrder: string;
  isActive: boolean;
}

interface SupplierStatsRowProps {
  suppliers: SupplierItem[];
}

export const SupplierStatsRow: React.FC<SupplierStatsRowProps> = ({ suppliers }) => {
  const totalSuppliers = suppliers.length;
  const activeCount = suppliers.filter((s) => s.isActive).length;
  const withPayableCount = suppliers.filter((s) => s.totalPayable > 0).length;
  const totalPayable = suppliers.reduce((sum, s) => sum + s.totalPayable, 0);

  const stats = [
    { label: "Total Suppliers", value: totalSuppliers, icon: Truck },
    { label: "Active", value: activeCount, icon: CheckCircle2 },
    { label: "Payable Accounts", value: withPayableCount, icon: Clock },
    {
      label: "Total Due (Payable)",
      value: `৳${totalPayable.toLocaleString("en-US")}`,
      icon: Wallet,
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
