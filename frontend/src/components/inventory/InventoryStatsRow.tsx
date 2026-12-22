import React from "react";
import { Boxes, AlertTriangle, XCircle, Wallet } from "lucide-react";

export interface InventoryRecord {
  id: string;
  businessId: string;
  productName: string;
  sku: string;
  category: string;
  unit: string;
  onHand: number;
  reserved: number;
  reorderLevel: number;
  unitCost: number;
  lastUpdated: string;
}

export interface StockMovement {
  id: string;
  businessId: string;
  sku: string;
  productName: string;
  type: "PURCHASE" | "SALE" | "SERVICE_USE" | "ADJUST_IN" | "ADJUST_OUT" | "DAMAGE";
  qtyDelta: number;
  note: string;
  createdAt: string;
}

interface InventoryStatsRowProps {
  records: InventoryRecord[];
}

export const InventoryStatsRow: React.FC<InventoryStatsRowProps> = ({ records }) => {
  const totalUnits = records.reduce((sum, r) => sum + Math.max(0, r.onHand), 0);
  const lowStockCount = records.filter(
    (r) => r.onHand > 0 && r.onHand <= r.reorderLevel
  ).length;
  const outOfStockCount = records.filter((r) => r.onHand <= 0).length;
  const valuation = records.reduce(
    (sum, r) => sum + Math.max(0, r.onHand) * r.unitCost,
    0
  );

  const stats = [
    { label: "Total Units On Hand", value: totalUnits.toLocaleString("en-US"), icon: Boxes },
    { label: "Low Stock", value: lowStockCount, icon: AlertTriangle },
    { label: "Out of Stock", value: outOfStockCount, icon: XCircle },
    {
      label: "Inventory Valuation",
      value: `৳${valuation.toLocaleString("en-US")}`,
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
