import React from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import type { BusinessItem } from "../../features/businesses/businessSlice";
import type { DashboardPeriod } from "./dashboardMetrics";

interface DashboardToolbarProps {
  businesses: BusinessItem[];
  activeBusinessId: string | "ALL";
  period: DashboardPeriod;
  onSelectBusiness: (id: string | "ALL") => void;
  onChangePeriod: (period: DashboardPeriod) => void;
}

const PERIODS: DashboardPeriod[] = ["7D", "30D", "12M"];

export const DashboardToolbar: React.FC<DashboardToolbarProps> = ({
  businesses,
  activeBusinessId,
  period,
  onSelectBusiness,
  onChangePeriod,
}) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-surface-card border border-border-subtle rounded-xl p-4">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => onSelectBusiness("ALL")}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
            activeBusinessId === "ALL"
              ? "bg-brand-primary text-white"
              : "bg-surface-muted text-text-secondary hover:text-text-primary"
          }`}
        >
          All Businesses
        </button>
        {businesses.map((biz) => (
          <button
            key={biz.id}
            type="button"
            onClick={() => onSelectBusiness(biz.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              activeBusinessId === biz.id
                ? "bg-brand-primary text-white"
                : "bg-surface-muted text-text-secondary hover:text-text-primary"
            }`}
          >
            {biz.name}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <div className="inline-flex rounded-lg border border-border-subtle p-0.5 bg-surface-canvas">
          {PERIODS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => onChangePeriod(p)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium ${
                period === p
                  ? "bg-surface-card text-text-primary shadow-xs"
                  : "text-text-muted"
              }`}
            >
              {p}
            </button>
          ))}
        </div>

        <Link
          to="/businesses/new"
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-brand-primary hover:bg-brand-primary-hover text-white text-xs font-medium"
        >
          <Plus className="h-3.5 w-3.5" />
          Business
        </Link>
      </div>
    </div>
  );
};
