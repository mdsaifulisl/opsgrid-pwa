import React from "react";
import { Package, AlertTriangle, CheckCircle2, Wallet } from "lucide-react";

export interface ProductItem {
  id: string;
  businessId: string;
  name: string;
  sku: string;
  category: string;
  unit: string;
  cost: number;
  price: number;
  stock: number;
  reorderLevel: number;
  isActive: boolean;
  imageUrl?: string;
}


interface ProductStatsRowProps {
  products: ProductItem[];
}

export const ProductStatsRow: React.FC<ProductStatsRowProps> = ({ products }) => {
  const totalSkus = products.length;
  const lowStockCount = products.filter((p) => p.stock <= p.reorderLevel).length;
  const activeCount = products.filter((p) => p.isActive).length;
  const stockValue = products.reduce((sum, p) => sum + p.cost * Math.max(0, p.stock), 0);

  const stats = [
    { label: "Total SKUs", value: totalSkus, icon: Package },
    { label: "Active Items", value: activeCount, icon: CheckCircle2 },
    { label: "Low Stock Alerts", value: lowStockCount, icon: AlertTriangle },
    {
      label: "Stock Value (Cost)",
      value: `৳${stockValue.toLocaleString("en-US")}`,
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
