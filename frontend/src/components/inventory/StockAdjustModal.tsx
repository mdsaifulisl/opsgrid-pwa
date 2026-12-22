import React, { useState } from "react";
import { X } from "lucide-react";
import type { InventoryRecord, StockMovement } from "./InventoryStatsRow";

interface StockAdjustModalProps {
  record: InventoryRecord;
  onClose: () => void;
  onSubmit: (params: {
    recordId: string;
    type: StockMovement["type"];
    qty: number;
    note: string;
  }) => void;
}

export const StockAdjustModal: React.FC<StockAdjustModalProps> = ({
  record,
  onClose,
  onSubmit,
}) => {
  const [type, setType] = useState<StockMovement["type"]>("ADJUST_IN");
  const [qty, setQty] = useState("1");
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericQty = Number(qty);
    if (!Number.isFinite(numericQty) || numericQty <= 0) {
      setError("Quantity must be greater than 0.");
      return;
    }

    const isOut = type === "ADJUST_OUT" || type === "DAMAGE";
    if (isOut && numericQty > record.onHand) {
      setError(`Cannot deduct more than on-hand stock (${record.onHand}).`);
      return;
    }

    onSubmit({
      recordId: record.id,
      type,
      qty: Math.floor(numericQty),
      note: note.trim() || "Manual stock adjustment",
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-surface-card border border-border-subtle rounded-xl p-5 space-y-4">
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-border-subtle">
          <div>
            <h3 className="font-display font-semibold text-base text-text-primary">
              Adjust Stock
            </h3>
            <p className="text-xs text-text-muted">
              {record.productName} ({record.sku}) • On hand: {record.onHand} {record.unit}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-text-muted hover:bg-surface-muted"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {error && (
          <div className="p-2.5 rounded-lg bg-status-danger-bg text-status-danger-text text-xs font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1">
              Adjustment Type
            </label>
            <select
              value={type}
              onChange={(e) => {
                setType(e.target.value as StockMovement["type"]);
                setError(null);
              }}
              className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm"
            >
              <option value="ADJUST_IN">Stock In (+)</option>
              <option value="ADJUST_OUT">Stock Out (-)</option>
              <option value="DAMAGE">Damaged / Defective (-)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1">
              Quantity ({record.unit})
            </label>
            <input
              type="number"
              min={1}
              value={qty}
              onChange={(e) => {
                setQty(e.target.value);
                setError(null);
              }}
              className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1">
              Reason / Note
            </label>
            <input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. Physical count correction, transit crack..."
              className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="h-9 px-3.5 rounded-lg border border-border-subtle text-xs font-medium text-text-secondary hover:bg-surface-muted"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-9 px-4 rounded-lg bg-brand-primary hover:bg-brand-primary-hover text-white text-xs font-medium"
            >
              Apply Adjustment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
