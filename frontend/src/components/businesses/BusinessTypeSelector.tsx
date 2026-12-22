import React from "react";
import { ShoppingBag, Wrench, Layers, SlidersHorizontal } from "lucide-react";
import type { BusinessType } from "../../features/businesses/businessSlice";

interface BusinessTypeSelectorProps {
  value: BusinessType;
  onChange: (type: BusinessType) => void;
}

const OPTIONS: {
  type: BusinessType;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    type: "RETAIL",
    title: "Retail",
    description: "Products, SKU/barcode POS, stock ledger, and supplier purchases.",
    icon: ShoppingBag,
  },
  {
    type: "SERVICE",
    title: "Service",
    description: "Repair job tickets, status board, technician notes, and parts usage.",
    icon: Wrench,
  },
  {
    type: "HYBRID",
    title: "Hybrid",
    description: "Both retail accessories counter and mobile servicing under one unit.",
    icon: Layers,
  },
  {
    type: "CUSTOM",
    title: "Custom",
    description: "Start with manual module toggles tailored to a specialized shop.",
    icon: SlidersHorizontal,
  },
];

export const BusinessTypeSelector: React.FC<BusinessTypeSelectorProps> = ({
  value,
  onChange,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {OPTIONS.map(({ type, title, description, icon: Icon }) => {
        const selected = value === type;
        return (
          <button
            key={type}
            type="button"
            onClick={() => onChange(type)}
            className={`text-left p-4 rounded-xl border transition flex items-start gap-3 ${
              selected
                ? "border-brand-primary bg-brand-soft/60 ring-1 ring-brand-primary/25"
                : "border-border-subtle bg-surface-card hover:bg-surface-canvas"
            }`}
          >
            <span
              className={`p-2 rounded-lg shrink-0 ${
                selected
                  ? "bg-brand-primary text-white"
                  : "bg-surface-muted text-text-secondary"
              }`}
            >
              <Icon className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-text-primary">{title}</div>
              <p className="text-xs text-text-muted mt-0.5 leading-relaxed">
                {description}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
};
