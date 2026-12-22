import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { ActivityItem } from "./dashboardMetrics";

interface RecentActivityCardProps {
  activities: ActivityItem[];
}

export const RecentActivityCard: React.FC<RecentActivityCardProps> = ({ activities }) => {
  return (
    <section className="bg-surface-card border border-border-subtle rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-semibold text-base text-text-primary">
          Recent Activity
        </h2>
        <Link
          to="/sales"
          className="text-xs font-medium text-brand-primary hover:underline inline-flex items-center gap-0.5"
        >
          Full history <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="divide-y divide-border-subtle">
        {activities.length === 0 ? (
          <p className="py-6 text-center text-xs text-text-muted">
            No recent activity for this workspace.
          </p>
        ) : (
          activities.map((act) => {
            const badgeClass =
              act.status === "Paid"
                ? "bg-status-paid-bg text-status-paid-text"
                : act.status === "Partial"
                ? "bg-status-partial-bg text-status-partial-text"
                : "bg-status-pending-bg text-status-pending-text";

            return (
              <div
                key={act.id}
                className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
              >
                <div>
                  <div className="text-sm font-medium text-text-primary">{act.title}</div>
                  <div className="text-xs text-text-muted">{act.meta}</div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${badgeClass}`}>
                    {act.status}
                  </span>
                  <span className="text-xs text-text-muted w-16 text-right">{act.time}</span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
};
