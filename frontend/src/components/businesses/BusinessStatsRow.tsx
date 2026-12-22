import React from "react";
import { Building2, CheckCircle2, Archive, Layers } from "lucide-react";
import type { BusinessItem } from "../../features/businesses/businessSlice";

interface BusinessStatsRowProps {
  businesses: BusinessItem[];
}

export const BusinessStatsRow: React.FC<BusinessStatsRowProps> = ({ businesses }) => {
  const total = businesses.length;
  const active = businesses.filter((b) => !b.isArchived).length;
  const archived = businesses.filter((b) => b.isArchived).length;
  const hybridOrService = businesses.filter(
    (b) => !b.isArchived && (b.type === "SERVICE" || b.type === "HYBRID")
  ).length;

  const stats = [
    { label: "Total Businesses", value: total, icon: Building2 },
    { label: "Active", value: active, icon: CheckCircle2 },
    { label: "Service / Hybrid", value: hybridOrService, icon: Layers },
    { label: "Archived", value: archived, icon: Archive },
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
