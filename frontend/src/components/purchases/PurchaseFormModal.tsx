/* eslint-disable react-hooks/purity */
import React, { useMemo, useState } from "react";
import { X, Plus, Trash2, History, Sparkles, RefreshCw } from "lucide-react";
import type { BusinessItem } from "../../features/businesses/businessSlice";
import type {
  PurchaseBillItem,
  PurchaseLineItem,
  PurchaseStatus,
} from "./PurchaseStatsRow";
import { generateProductSku } from "../../utils/skuGenerator";

export interface SupplierOption {
  id: string;
  businessId: string;
  name: string;
  phone: string;
}

interface PurchaseFormModalProps {
  businesses: BusinessItem[];
  defaultBusinessId: string;
  suppliers: SupplierOption[];
  existingBills: PurchaseBillItem[];
  onClose: () => void;
  onSave: (bill: PurchaseBillItem) => void;
}

export const PurchaseFormModal: React.FC<PurchaseFormModalProps> = ({
  businesses,
  defaultBusinessId,
  suppliers,
  existingBills,
  onClose,
  onSave,
}) => {
  const [businessId, setBusinessId] = useState(defaultBusinessId);
  const [supplierId, setSupplierId] = useState(suppliers[0]?.id ?? "");
  const [discount, setDiscount] = useState("0");
  const [paid, setPaid] = useState("0");
  const [note, setNote] = useState("");
  const [lines, setLines] = useState<PurchaseLineItem[]>([
    { name: "", sku: "", qty: 1, unitCost: 0 },
  ]);
  const [manualSkuRows, setManualSkuRows] = useState<Record<number, boolean>>({});
  const [error, setError] = useState<string | null>(null);

  const selectedSupplier = useMemo(
    () => suppliers.find((s) => s.id === supplierId) ?? null,
    [suppliers, supplierId]
  );

  const previousBills = useMemo(() => {
    if (!supplierId) return [];
    return existingBills.filter((b) => b.supplierId === supplierId);
  }, [existingBills, supplierId]);

  const handleLoadPreviousBill = (bill: PurchaseBillItem) => {
    setBusinessId(bill.businessId);
    setLines(
      bill.items.map((item) => ({
        ...item,
        sku:
          item.sku ||
          generateProductSku({ businessId: bill.businessId, name: item.name }),
      }))
    );
    const locked: Record<number, boolean> = {};
    bill.items.forEach((_, i) => {
      locked[i] = true;
    });
    setManualSkuRows(locked);
    setDiscount(String(bill.discount));
  };

  const handleLineChange = (
    idx: number,
    patch: Partial<PurchaseLineItem>
  ) => {
    setLines((prev) =>
      prev.map((row, i) => {
        if (i !== idx) return row;
        const nextRow = { ...row, ...patch };

        if (patch.name !== undefined && !manualSkuRows[idx]) {
          nextRow.sku = patch.name.trim()
            ? generateProductSku({ businessId, name: patch.name })
            : "";
        }
        return nextRow;
      })
    );
  };

  const handleSkuChange = (idx: number, value: string) => {
    setManualSkuRows((prev) => ({ ...prev, [idx]: true }));
    setLines((prev) =>
      prev.map((row, i) =>
        i === idx ? { ...row, sku: value.toUpperCase() } : row
      )
    );
  };

  const handleRegenerateLineSku = (idx: number) => {
    setManualSkuRows((prev) => ({ ...prev, [idx]: false }));
    setLines((prev) =>
      prev.map((row, i) =>
        i === idx
          ? {
              ...row,
              sku: generateProductSku({
                businessId,
                name: row.name || "ITEM",
              }),
            }
          : row
      )
    );
  };

  const validLines = lines.filter((l) => l.name.trim().length > 0);
  const subtotal = validLines.reduce(
    (sum, l) => sum + Math.max(0, l.qty) * Math.max(0, l.unitCost),
    0
  );
  const numericDiscount = Math.max(0, Number(discount) || 0);
  const total = Math.max(0, subtotal - numericDiscount);
  const numericPaid = Math.min(total, Math.max(0, Number(paid) || 0));
  const due = Math.max(0, total - numericPaid);

  const status: PurchaseStatus =
    due === 0 ? "PAID" : numericPaid > 0 ? "PARTIAL" : "DUE";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSupplier) {
      setError("Please select a supplier.");
      return;
    }
    if (validLines.length === 0) {
      setError("Add at least one purchased item.");
      return;
    }

    onSave({
      id: `pur-${Date.now()}`,
      businessId,
      billNo: `PUR-${Math.floor(400 + Math.random() * 599)}`,
      supplierId: selectedSupplier.id,
      supplierName: selectedSupplier.name,
      supplierPhone: selectedSupplier.phone,
      date: "Today",
      items: validLines.map((l) => ({
        ...l,
        name: l.name.trim(),
        sku:
          l.sku?.trim().toUpperCase() ||
          generateProductSku({ businessId, name: l.name }),
      })),
      subtotal,
      discount: numericDiscount,
      total,
      paid: numericPaid,
      due,
      status,
      note: note.trim() || undefined,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] flex flex-col bg-surface-card border border-border-subtle rounded-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 sm:p-5 border-b border-border-subtle flex items-center justify-between">
          <div>
            <h3 className="font-display font-semibold text-base text-text-primary">
              New Purchase / Restock Bill
            </h3>
            <p className="text-xs text-text-muted">
              Record incoming stock, load a previous bill, and track supplier due.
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

        <form onSubmit={handleSubmit} className="p-4 sm:p-5 overflow-y-auto space-y-4">
          {error && (
            <div className="p-2.5 rounded-lg bg-status-danger-bg text-status-danger-text text-xs font-medium">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-text-secondary mb-1">
                Business Workspace
              </label>
              <select
                value={businessId}
                onChange={(e) => setBusinessId(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm"
              >
                {businesses.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="flex items-center gap-1 text-xs font-medium text-text-secondary mb-1">
                <Sparkles className="h-3.5 w-3.5 text-brand-primary" />
                Supplier *
              </label>
              <select
                value={supplierId}
                onChange={(e) => setSupplierId(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm"
              >
                {suppliers.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.phone})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {previousBills.length > 0 && (
            <div className="p-3 rounded-xl bg-surface-canvas border border-border-subtle space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-text-primary">
                <History className="h-3.5 w-3.5 text-brand-primary" />
                Load Items from Previous Bill
              </div>
              <div className="flex flex-wrap gap-2">
                {previousBills.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => handleLoadPreviousBill(b)}
                    className="px-3 py-1.5 rounded-lg border border-border-subtle bg-surface-card hover:border-brand-primary text-xs text-left"
                  >
                    <div className="font-semibold text-text-primary">
                      {b.billNo} • {b.date}
                    </div>
                    <div className="text-[11px] text-text-muted truncate max-w-[220px]">
                      {b.items.map((i) => `${i.name} (${i.qty})`).join(", ")}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-text-primary">
                Line Items (Auto SKU)
              </span>
              <button
                type="button"
                onClick={() =>
                  setLines((prev) => [
                    ...prev,
                    { name: "", sku: "", qty: 1, unitCost: 0 },
                  ])
                }
                className="inline-flex items-center gap-1 text-xs font-medium text-brand-primary hover:underline"
              >
                <Plus className="h-3.5 w-3.5" /> Add Row
              </button>
            </div>

            {lines.map((line, idx) => (
              <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                <input
                  value={line.name}
                  onChange={(e) => handleLineChange(idx, { name: e.target.value })}
                  placeholder="Item name"
                  className="col-span-4 h-9 px-2.5 rounded-lg border border-border-subtle bg-surface-canvas text-xs"
                />
                <div className="col-span-3 relative flex items-center">
                  <input
                    value={line.sku ?? ""}
                    onChange={(e) => handleSkuChange(idx, e.target.value)}
                    placeholder="Auto SKU"
                    className="w-full h-9 pl-2 pr-7 rounded-lg border border-border-subtle bg-surface-canvas text-xs font-mono uppercase"
                  />
                  <button
                    type="button"
                    onClick={() => handleRegenerateLineSku(idx)}
                    title="Regenerate SKU"
                    className="absolute right-1.5 text-text-muted hover:text-brand-primary"
                  >
                    <RefreshCw className="h-3 w-3" />
                  </button>
                </div>
                <input
                  type="number"
                  min={1}
                  value={line.qty}
                  onChange={(e) =>
                    handleLineChange(idx, {
                      qty: Math.max(1, Number(e.target.value) || 1),
                    })
                  }
                  placeholder="Qty"
                  className="col-span-2 h-9 px-2 rounded-lg border border-border-subtle bg-surface-canvas text-xs"
                />
                <input
                  type="number"
                  min={0}
                  value={line.unitCost || ""}
                  onChange={(e) =>
                    handleLineChange(idx, {
                      unitCost: Math.max(0, Number(e.target.value) || 0),
                    })
                  }
                  placeholder="Rate ৳"
                  className="col-span-2 h-9 px-2 rounded-lg border border-border-subtle bg-surface-canvas text-xs"
                />
                <button
                  type="button"
                  onClick={() => {
                    setLines((prev) =>
                      prev.length === 1 ? prev : prev.filter((_, i) => i !== idx)
                    );
                    setManualSkuRows((prev) => {
                      const next = { ...prev };
                      delete next[idx];
                      return next;
                    });
                  }}
                  className="col-span-1 h-9 flex items-center justify-center rounded-lg text-text-muted hover:bg-status-danger-bg hover:text-status-danger-text"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-border-subtle">
            <div>
              <label className="block text-xs font-medium text-text-secondary mb-1">
                Discount (৳)
              </label>
              <input
                type="number"
                min={0}
                value={discount}
                onChange={(e) => setDiscount(e.target.value)}
                className="w-full h-9 px-2.5 rounded-lg border border-border-subtle bg-surface-canvas text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-text-secondary mb-1">
                Paid Now (৳)
              </label>
              <input
                type="number"
                min={0}
                value={paid}
                onChange={(e) => setPaid(e.target.value)}
                className="w-full h-9 px-2.5 rounded-lg border border-border-subtle bg-surface-canvas text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-text-secondary mb-1">
                Note (Optional)
              </label>
              <input
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Challan / memo ref"
                className="w-full h-9 px-2.5 rounded-lg border border-border-subtle bg-surface-canvas text-xs"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-surface-canvas text-xs">
            <span>
              Subtotal: <strong>৳{subtotal.toLocaleString("en-US")}</strong>
            </span>
            <span>
              Total: <strong>৳{total.toLocaleString("en-US")}</strong>
            </span>
            <span className="text-status-danger-text">
              Due: <strong>৳{due.toLocaleString("en-US")}</strong> ({status})
            </span>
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
              Save Purchase Bill
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
