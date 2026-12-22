import React from "react";
import { Package, Plus } from "lucide-react";

export interface PosProductItem {
  id: string;
  businessId: string;
  name: string;
  sku: string;
  category: string;
  unit: string;
  price: number;
  stock: number;
  imageUrl?: string;
}

interface PosProductGridProps {
  products: PosProductItem[];
  showBusinessBadge: boolean;
  businessNameMap: Record<string, string>;
  cartQtyMap: Record<string, number>;
  onAddToCart: (product: PosProductItem) => void;
}

export const PosProductGrid: React.FC<PosProductGridProps> = ({
  products,
  showBusinessBadge,
  businessNameMap,
  cartQtyMap,
  onAddToCart,
}) => {
  if (products.length === 0) {
    return (
      <div className="bg-surface-card border border-border-subtle rounded-xl py-14 text-center text-sm text-text-muted">
        No products match your search or selected category.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3">
      {products.map((prod) => {
        const inCart = cartQtyMap[prod.id] ?? 0;
        const remaining = Math.max(0, prod.stock - inCart);
        const isOut = remaining <= 0;

        return (
          <button
            key={prod.id}
            type="button"
            disabled={isOut}
            onClick={() => onAddToCart(prod)}
            className={`group text-left bg-surface-card border rounded-xl p-3 transition flex flex-col justify-between gap-2.5 ${
              isOut
                ? "border-border-subtle opacity-60 cursor-not-allowed"
                : "border-border-subtle hover:border-brand-primary hover:shadow-xs"
            }`}
          >
            <div className="space-y-2">
              <div className="relative aspect-square w-full rounded-lg border border-border-subtle bg-surface-canvas overflow-hidden flex items-center justify-center">
                {prod.imageUrl ? (
                  <img
                    src={prod.imageUrl}
                    alt={prod.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Package className="h-7 w-7 text-text-muted" />
                )}

                {inCart > 0 && (
                  <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-brand-primary text-white text-[11px] font-semibold">
                    {inCart} in cart
                  </span>
                )}
              </div>

              <div>
                <div className="font-medium text-xs sm:text-sm text-text-primary line-clamp-2 leading-snug">
                  {prod.name}
                </div>
                <div className="text-[11px] text-text-muted font-mono mt-0.5">
                  {prod.sku}
                </div>
                {showBusinessBadge && (
                  <div className="text-[10px] text-brand-primary font-medium mt-0.5 truncate">
                    {businessNameMap[prod.businessId] ?? prod.businessId}
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-border-subtle">
              <div>
                <div className="font-display font-bold text-sm text-text-primary">
                  ৳{prod.price.toLocaleString("en-US")}
                </div>
                <div
                  className={`text-[10px] ${
                    isOut ? "text-status-danger-text font-medium" : "text-text-muted"
                  }`}
                >
                  {isOut ? "Out of stock" : `${remaining} ${prod.unit} left`}
                </div>
              </div>

              <span className="h-7 w-7 rounded-lg bg-brand-soft text-brand-primary group-hover:bg-brand-primary group-hover:text-white flex items-center justify-center transition shrink-0">
                <Plus className="h-4 w-4" />
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
};
