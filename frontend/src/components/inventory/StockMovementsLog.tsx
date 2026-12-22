import React from "react";
import { ArrowDownLeft, ArrowUpRight, History } from "lucide-react";
import type { StockMovement } from "./InventoryStatsRow";

interface StockMovementsLogProps {
  movements: StockMovement[];
  showBusinessColumn: boolean;
  businessNameMap: Record<string, string>;
}

export const StockMovementsLog: React.FC<StockMovementsLogProps> = ({
  movements,
  showBusinessColumn,
  businessNameMap,
}) => {
  return (
    <section className="bg-surface-card border border-border-subtle rounded-xl p-5 space-y-4">
      <div className="flex items-center gap-2">
        <History className="h-4 w-4 text-brand-primary" />
        <h3 className="font-display font-semibold text-base text-text-primary">
          Stock Movements Ledger
        </h3>
      </div>

      {movements.length === 0 ? (
        <p className="py-6 text-center text-xs text-text-muted">
          No stock movements recorded for this workspace.
        </p>
      ) : (
        <div className="divide-y divide-border-subtle">
          {movements.map((m) => {
            const isPositive = m.qtyDelta >= 0;
            return (
              <div
                key={m.id}
                className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <span
                    className={`mt-0.5 p-1.5 rounded-lg shrink-0 ${
                      isPositive
                        ? "bg-status-paid-bg text-status-paid-text"
                        : "bg-status-danger-bg text-status-danger-text"
                    }`}
                  >
                    {isPositive ? (
                      <ArrowDownLeft className="h-3.5 w-3.5" />
                    ) : (
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-text-primary truncate">
                      {m.productName}{" "}
                      <span className="font-mono text-xs text-text-muted">({m.sku})</span>
                    </div>
                    <div className="text-xs text-text-muted">
                      {m.type.replace("_", " ")} • {m.note}
                      {showBusinessColumn && (
                        <span> • {businessNameMap[m.businessId] ?? m.businessId}</span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                      isPositive
                        ? "bg-status-paid-bg text-status-paid-text"
                        : "bg-status-danger-bg text-status-danger-text"
                    }`}
                  >
                    {isPositive ? `+${m.qtyDelta}` : m.qtyDelta}
                  </span>
                  <span className="text-xs text-text-muted w-20 text-right">
                    {m.createdAt}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
