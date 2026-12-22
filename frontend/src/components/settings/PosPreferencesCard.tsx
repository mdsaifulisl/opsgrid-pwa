import React from "react";
import { Receipt } from "lucide-react";

export interface PosSettingsState {
  currencySymbol: string;
  receiptHeader: string;
  receiptFooter: string;
  defaultPaymentMethod: "CASH" | "BKASH" | "CARD" | "DUE";
  requireCustomerForDue: boolean;
  autoPrintReceipt: boolean;
}

interface PosPreferencesCardProps {
  value: PosSettingsState;
  onChange: (next: PosSettingsState) => void;
}

export const PosPreferencesCard: React.FC<PosPreferencesCardProps> = ({
  value,
  onChange,
}) => {
  return (
    <div className="bg-surface-card border border-border-subtle rounded-xl p-5 space-y-4">
      <div className="flex items-center gap-2.5 pb-3 border-b border-border-subtle">
        <div className="h-9 w-9 rounded-lg bg-surface-canvas border border-border-subtle text-text-secondary flex items-center justify-center shrink-0">
          <Receipt className="h-4 w-4" />
        </div>
        <div>
          <h3 className="font-display font-semibold text-sm text-text-primary">
            POS & Receipt Defaults
          </h3>
          <p className="text-xs text-text-muted">
            Counter rules for due sales, payment defaults, and printed slips.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
        <div>
          <label className="block font-medium text-text-secondary mb-1">
            Currency Symbol
          </label>
          <input
            value={value.currencySymbol}
            onChange={(e) =>
              onChange({ ...value, currencySymbol: e.target.value })
            }
            className="w-full h-9 px-3 rounded-lg border border-border-subtle bg-surface-canvas"
          />
        </div>

        <div>
          <label className="block font-medium text-text-secondary mb-1">
            Default Payment Method
          </label>
          <select
            value={value.defaultPaymentMethod}
            onChange={(e) =>
              onChange({
                ...value,
                defaultPaymentMethod: e.target
                  .value as PosSettingsState["defaultPaymentMethod"],
              })
            }
            className="w-full h-9 px-3 rounded-lg border border-border-subtle bg-surface-canvas"
          >
            <option value="CASH">CASH</option>
            <option value="BKASH">BKASH</option>
            <option value="CARD">CARD</option>
            <option value="DUE">DUE</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="block font-medium text-text-secondary mb-1">
            Receipt Header Note
          </label>
          <input
            value={value.receiptHeader}
            onChange={(e) =>
              onChange({ ...value, receiptHeader: e.target.value })
            }
            placeholder="Shop tagline or address line"
            className="w-full h-9 px-3 rounded-lg border border-border-subtle bg-surface-canvas"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block font-medium text-text-secondary mb-1">
            Receipt Footer Note
          </label>
          <input
            value={value.receiptFooter}
            onChange={(e) =>
              onChange({ ...value, receiptFooter: e.target.value })
            }
            placeholder="Warranty / return policy"
            className="w-full h-9 px-3 rounded-lg border border-border-subtle bg-surface-canvas"
          />
        </div>
      </div>

      <div className="space-y-2.5 pt-2 border-t border-border-subtle text-xs">
        <label className="flex items-center justify-between gap-3 cursor-pointer">
          <span className="text-text-primary font-medium">
            Require customer selection for due/partial sales
          </span>
          <input
            type="checkbox"
            checked={value.requireCustomerForDue}
            onChange={(e) =>
              onChange({ ...value, requireCustomerForDue: e.target.checked })
            }
            className="h-4 w-4 accent-brand-primary"
          />
        </label>

        <label className="flex items-center justify-between gap-3 cursor-pointer">
          <span className="text-text-primary font-medium">
            Open print dialog automatically after checkout
          </span>
          <input
            type="checkbox"
            checked={value.autoPrintReceipt}
            onChange={(e) =>
              onChange({ ...value, autoPrintReceipt: e.target.checked })
            }
            className="h-4 w-4 accent-brand-primary"
          />
        </label>
      </div>
    </div>
  );
};
