import React from "react";
import { TrendingUp, ShoppingBag, Wrench, Boxes, Clock } from "lucide-react";
import { formatBDT, type DashboardMetricsData } from "./dashboardMetrics";

interface KpiCardsGridProps {
  metrics: DashboardMetricsData;
}

export const KpiCardsGrid: React.FC<KpiCardsGridProps> = ({ metrics }) => {
  const kpis = [
    { label: "Sales", value: formatBDT(metrics.sales), icon: TrendingUp, featured: true },
    { label: "Purchase", value: formatBDT(metrics.purchase), icon: ShoppingBag, featured: false },
    { label: "Service Income", value: formatBDT(metrics.serviceIncome), icon: Wrench, featured: false },
    { label: "Stock Value", value: formatBDT(metrics.stockValue), icon: Boxes, featured: false },
    { label: "Due", value: formatBDT(metrics.due), icon: Clock, featured: false },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
      {kpis.map(({ label, value, icon: Icon, featured }) => (
        <div
          key={label}
          className={`rounded-xl p-4 border transition ${
            featured
              ? "bg-gradient-to-br from-brand-gradient-start to-brand-gradient-end text-white border-transparent"
              : "bg-surface-card text-text-primary border-border-subtle"
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className={`text-xs font-medium ${featured ? "text-white/85" : "text-text-muted"}`}>
              {label}
            </span>
            <span
              className={`p-2 rounded-lg ${
                featured ? "bg-white/15 text-white" : "bg-brand-soft text-brand-primary"
              }`}
            >
              <Icon className="h-4 w-4" />
            </span>
          </div>
          <div className="font-display font-bold text-xl tracking-tight">{value}</div>
        </div>
      ))}
    </div>
  );
};
