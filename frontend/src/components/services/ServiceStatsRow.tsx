import React from "react";
import { Wrench, Clock, CheckCircle2, AlertCircle } from "lucide-react";

export type ServiceStatus =
  | "PENDING"
  | "IN_PROGRESS"
  | "READY"
  | "DELIVERED";

export interface ServicePartItem {
  name: string;
  sku?: string;
  qty: number;
  cost: number;
}

export interface ServiceTicketItem {
  id: string;
  businessId: string;
  ticketNo: string;
  date: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  device: string;
  issue: string;
  status: ServiceStatus;
  parts: ServicePartItem[];
  serviceCharge: number;
  total: number;
  paid: number;
  due: number;
  technician?: string;
  note?: string;
}

interface ServiceStatsRowProps {
  tickets: ServiceTicketItem[];
}

export const ServiceStatsRow: React.FC<ServiceStatsRowProps> = ({
  tickets,
}) => {
  const activeCount = tickets.filter(
    (t) => t.status === "PENDING" || t.status === "IN_PROGRESS"
  ).length;
  const readyCount = tickets.filter((t) => t.status === "READY").length;
  const revenue = tickets.reduce((sum, t) => sum + t.total, 0);
  const due = tickets.reduce((sum, t) => sum + t.due, 0);

  const cards = [
    {
      label: "Active Jobs",
      value: activeCount,
      sub: `${tickets.length} total tickets`,
      icon: Wrench,
      tone: "text-brand-primary bg-brand-soft",
    },
    {
      label: "Ready for Pickup",
      value: readyCount,
      sub: "Awaiting customer",
      icon: Clock,
      tone: "text-status-partial-text bg-status-partial-bg",
    },
    {
      label: "Service Revenue",
      value: `৳${revenue.toLocaleString("en-US")}`,
      sub: "Parts + labor",
      icon: CheckCircle2,
      tone: "text-status-paid-text bg-status-paid-bg",
    },
    {
      label: "Pending Due",
      value: `৳${due.toLocaleString("en-US")}`,
      sub: `${tickets.filter((t) => t.due > 0).length} unpaid jobs`,
      icon: AlertCircle,
      tone: "text-status-danger-text bg-status-danger-bg",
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
