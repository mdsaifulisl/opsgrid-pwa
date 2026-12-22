import React from "react";
import { SlidersHorizontal } from "lucide-react";
import type { InventoryRecord } from "./InventoryStatsRow";

interface StockLevelsTableProps {
  records: InventoryRecord[];
  showBusinessColumn: boolean;
  businessNameMap: Record<string, string>;
  onAdjustClick: (record: InventoryRecord) => void;
}

export const StockLevelsTable: React.FC<StockLevelsTableProps> = ({
  records,
  showBusinessColumn,
  businessNameMap,
  onAdjustClick,
}) => {
  return (
    <div className="bg-surface-card border border-border-subtle rounded-xl overflow-x-auto">
      <table className="w-full text-left border-collapse min-w-[780px]">
        <thead>
          <tr className="bg-surface-muted/70 text-[11px] uppercase tracking-wider text-text-muted border-b border-border-subtle">
            <th className="py-3 px-4 font-semibold">Item</th>
            <th className="py-3 px-4 font-semibold">SKU</th>
            {showBusinessColumn && (
              <th className="py-3 px-4 font-semibold">Business</th>
            )}
            <th className="py-3 px-4 font-semibold text-right">On Hand</th>
            <th className="py-3 px-4 font-semibold text-right">Reserved</th>
            <th className="py-3 px-4 font-semibold text-right">Available</th>
            <th className="py-3 px-4 font-semibold text-right">Reorder At</th>
            <th className="py-3 px-4 font-semibold text-right">Asset Value</th>
            <th className="py-3 px-4 font-semibold text-center">Health</th>
            <th className="py-3 px-4 font-semibold text-right">Adjust</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border-subtle text-sm">
          {records.map((rec) => {
            const available = Math.max(0, rec.onHand - rec.reserved);
            const assetValue = Math.max(0, rec.onHand) * rec.unitCost;

            const badge =
              rec.onHand <= 0
                ? { text: "Out of Stock", cls: "bg-status-danger-bg text-status-danger-text" }
                : rec.onHand <= rec.reorderLevel
                ? { text: "Low Stock", cls: "bg-status-pending-bg text-status-pending-text" }
                : { text: "Healthy", cls: "bg-status-paid-bg text-status-paid-text" };

            return (
              <tr key={rec.id} className="hover:bg-surface-canvas/70">
                <td className="py-3 px-4">
                  <div className="font-medium text-text-primary">{rec.productName}</div>
                  <div className="text-[11px] text-text-muted">
                    {rec.category} • {rec.unit}
                  </div>
                </td>
                <td className="py-3 px-4 font-mono text-xs text-text-secondary">
                  {rec.sku}
                </td>
                {showBusinessColumn && (
                  <td className="py-3 px-4 text-xs text-text-secondary">
                    {businessNameMap[rec.businessId] ?? rec.businessId}
                  </td>
                )}
                <td className="py-3 px-4 text-right font-semibold text-text-primary">
                  {rec.onHand}
                </td>
                <td className="py-3 px-4 text-right text-text-secondary">
                  {rec.reserved}
                </td>
                <td className="py-3 px-4 text-right font-medium text-brand-primary">
                  {available}
                </td>
                <td className="py-3 px-4 text-right text-text-secondary">
                  {rec.reorderLevel}
                </td>
                <td className="py-3 px-4 text-right font-medium text-text-primary">
                  ৳{assetValue.toLocaleString("en-US")}
                </td>
                <td className="py-3 px-4 text-center">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${badge.cls}`}>
                    {badge.text}
                  </span>
                </td>
                <td className="py-3 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => onAdjustClick(rec)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-border-subtle text-xs font-medium text-text-primary hover:bg-surface-muted"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                    Adjust
                  </button>
                </td>
              </tr>
            );
          })}

          {records.length === 0 && (
            <tr>
              <td
                colSpan={showBusinessColumn ? 10 : 9}
                className="py-12 text-center text-sm text-text-muted"
              >
                No stock records match your current filter or workspace.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
