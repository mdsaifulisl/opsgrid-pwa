import React from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, ArrowUpRight } from "lucide-react";
import type { LowStockItem } from "./dashboardMetrics";

interface LowStockAlertCardProps {
  items: LowStockItem[];
}

export const LowStockAlertCard: React.FC<LowStockAlertCardProps> = ({ items }) => {
  return (
    <section className="bg-surface-card border border-border-subtle rounded-xl p-5 flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-status-danger" />
          <h2 className="font-display font-semibold text-base text-text-primary">
            Low Stock Alert
          </h2>
        </div>
        <Link
          to="/inventory"
          className="text-xs font-medium text-brand-primary hover:underline inline-flex items-center gap-0.5"
        >
          View all <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="space-y-2.5 flex-1">
        {items.length === 0 ? (
          <p className="py-8 text-center text-xs text-text-muted">
            No low stock items in this workspace.
          </p>
        ) : (
          items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-3 rounded-lg bg-surface-canvas border border-border-subtle"
            >
              <div className="min-w-0">
                <div className="text-sm font-medium text-text-primary truncate">{item.name}</div>
                <div className="text-[11px] text-text-muted">
                  SKU: {item.sku} • Min: {item.reorder}
                </div>
              </div>
              <span className="ml-2 shrink-0 px-2 py-0.5 rounded-full text-xs font-semibold bg-status-danger-bg text-status-danger-text">
                {item.stock} left
              </span>
            </div>
          ))
        )}
      </div>
    </section>
  );
};
