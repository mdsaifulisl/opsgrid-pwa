import React from "react";
import { Users, UserCheck, Clock, Wallet } from "lucide-react";

export interface CustomerItem {
  id: string;
  businessId: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  totalSpent: number;
  totalDue: number;
  visits: number;
  lastVisit: string;
  isActive: boolean;
}

interface CustomerStatsRowProps {
  customers: CustomerItem[];
}

export const CustomerStatsRow: React.FC<CustomerStatsRowProps> = ({ customers }) => {
  const totalCustomers = customers.length;
  const activeCount = customers.filter((c) => c.isActive).length;
  const withDueCount = customers.filter((c) => c.totalDue > 0).length;
  const totalReceivable = customers.reduce((sum, c) => sum + c.totalDue, 0);

  const stats = [
    { label: "Total Customers", value: totalCustomers, icon: Users },
    { label: "Active", value: activeCount, icon: UserCheck },
    { label: "Customers With Due", value: withDueCount, icon: Clock },
    {
      label: "Total Due (Receivable)",
      value: `৳${totalReceivable.toLocaleString("en-US")}`,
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
