import React from "react";
import type { BusinessModules } from "../../features/businesses/businessSlice";

interface BusinessModuleTogglesProps {
  modules: BusinessModules;
  onToggle: (key: keyof BusinessModules) => void;
}

const MODULE_META: { key: keyof BusinessModules; label: string; hint: string }[] = [
  { key: "products", label: "Products", hint: "Catalog & pricing" },
  { key: "inventory", label: "Inventory", hint: "Stock movements & alerts" },
  { key: "purchases", label: "Purchases", hint: "Vendor bills & returns" },
  { key: "sales", label: "Sales / POS", hint: "Checkout & receipts" },
  { key: "services", label: "Services", hint: "Repair tickets & parts" },
  { key: "finance", label: "Finance", hint: "Income, expenses & cash" },
  { key: "reports", label: "Reports", hint: "P&L & CSV/PDF exports" },
];

export const BusinessModuleToggles: React.FC<BusinessModuleTogglesProps> = ({
  modules,
  onToggle,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
      {MODULE_META.map(({ key, label, hint }) => {
        const enabled = modules[key];
        return (
          <button
            key={key}
            type="button"
            role="switch"
            aria-checked={enabled}
            onClick={() => onToggle(key)}
            className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg border text-left transition ${
              enabled
                ? "border-brand-primary/50 bg-brand-soft/40"
                : "border-border-subtle bg-surface-canvas opacity-75"
            }`}
          >
            <div className="min-w-0">
              <div className="text-xs font-semibold text-text-primary">{label}</div>
              <div className="text-[11px] text-text-muted truncate">{hint}</div>
            </div>
            <span
              className={`h-5 w-9 rounded-full p-0.5 transition-colors shrink-0 flex items-center ${
                enabled ? "bg-brand-primary justify-end" : "bg-slate-300 justify-start"
              }`}
            >
              <span className="h-4 w-4 rounded-full bg-white shadow-xs" />
            </span>
          </button>
        );
      })}
    </div>
  );
};
