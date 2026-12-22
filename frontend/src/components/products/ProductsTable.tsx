import React from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Pencil, Package } from "lucide-react";
import type { ProductItem } from "./ProductStatsRow";

interface ProductsTableProps {
  products: ProductItem[];
  showBusinessColumn: boolean;
  businessNameMap: Record<string, string>;
  onToggleActive: (id: string) => void;
}

export const ProductsTable: React.FC<ProductsTableProps> = ({
  products,
  showBusinessColumn,
  businessNameMap,
  onToggleActive,
}) => {
  return (
    <div className="bg-surface-card border border-border-subtle rounded-xl overflow-x-auto">
      <table className="w-full text-left border-collapse min-w-[800px]">
        <thead>
          <tr className="bg-surface-muted/70 text-[11px] uppercase tracking-wider text-text-muted border-b border-border-subtle">
            <th className="py-3 px-4 font-semibold">Product</th>
            <th className="py-3 px-4 font-semibold">SKU</th>
            {showBusinessColumn && (
              <th className="py-3 px-4 font-semibold">Business</th>
            )}
            <th className="py-3 px-4 font-semibold">Category</th>
            <th className="py-3 px-4 font-semibold text-right">Cost</th>
            <th className="py-3 px-4 font-semibold text-right">Sale Price</th>
            <th className="py-3 px-4 font-semibold text-right">Stock</th>
            <th className="py-3 px-4 font-semibold text-center">Status</th>
            <th className="py-3 px-4 font-semibold text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border-subtle text-sm">
          {products.map((p) => {
            const isLow = p.stock <= p.reorderLevel;
            const margin =
              p.price > 0 ? Math.round(((p.price - p.cost) / p.price) * 100) : 0;

            return (
              <tr key={p.id} className="hover:bg-surface-canvas/70">
                <td className="py-3 px-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="h-11 w-11 rounded-lg border border-border-subtle bg-surface-canvas overflow-hidden flex items-center justify-center shrink-0">
                      {p.imageUrl ? (
                        <img
                          src={p.imageUrl}
                          alt={p.name}
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <Package className="h-5 w-5 text-text-muted" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="font-medium text-text-primary truncate">
                        {p.name}
                      </div>
                      <div className="text-[11px] text-text-muted">
                        Unit: {p.unit} • Margin: {margin}%
                      </div>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4 font-mono text-xs text-text-secondary">
                  {p.sku}
                </td>
                {showBusinessColumn && (
                  <td className="py-3 px-4 text-xs text-text-secondary">
                    {businessNameMap[p.businessId] ?? p.businessId}
                  </td>
                )}
                <td className="py-3 px-4 text-text-secondary">{p.category}</td>
                <td className="py-3 px-4 text-right text-text-secondary">
                  ৳{p.cost.toLocaleString("en-US")}
                </td>
                <td className="py-3 px-4 text-right font-medium text-text-primary">
                  ৳{p.price.toLocaleString("en-US")}
                </td>
                <td className="py-3 px-4 text-right">
                  <span className="font-semibold text-text-primary">{p.stock}</span>
                  <span className="text-[11px] text-text-muted ml-1">
                    / min {p.reorderLevel}
                  </span>
                </td>
                <td className="py-3 px-4 text-center">
                  <button
                    type="button"
                    onClick={() => onToggleActive(p.id)}
                    title="Click to toggle active state"
                    className={`px-2.5 py-0.5 rounded-full text-xs font-medium transition ${
                      !p.isActive
                        ? "bg-surface-muted text-text-muted"
                        : isLow
                        ? "bg-status-danger-bg text-status-danger-text"
                        : "bg-status-paid-bg text-status-paid-text"
                    }`}
                  >
                    {!p.isActive ? "Inactive" : isLow ? "Low Stock" : "In Stock"}
                  </button>
                </td>
                <td className="py-3 px-4 text-right">
                  <div className="inline-flex items-center gap-1.5">
                    <Link
                      to="/pos"
                      title="Sell in POS"
                      className="p-1.5 rounded-lg border border-border-subtle text-text-secondary hover:bg-surface-muted hover:text-brand-primary"
                    >
                      <ShoppingCart className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      to={`/products/new?edit=${p.id}`}
                      title="Edit product"
                      className="p-1.5 rounded-lg border border-border-subtle text-text-secondary hover:bg-surface-muted hover:text-text-primary"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </td>
              </tr>
            );
          })}

          {products.length === 0 && (
            <tr>
              <td
                colSpan={showBusinessColumn ? 9 : 8}
                className="py-12 text-center text-sm text-text-muted"
              >
                No products match your current filter or workspace.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
