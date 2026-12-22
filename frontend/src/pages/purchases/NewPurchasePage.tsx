/* eslint-disable react-hooks/purity */
import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Receipt,
  Plus,
  Trash2,
  History,
  Sparkles,
  RefreshCw,
} from "lucide-react";
import { useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import type { BusinessItem } from "../../features/businesses/businessSlice";
import type {
  PurchaseBillItem,
  PurchaseLineItem,
  PurchaseStatus,
} from "../../components/purchases/PurchaseStatsRow";
import type { SupplierOption } from "../../components/purchases/PurchaseFormModal";
import { generateProductSku } from "../../utils/skuGenerator";

const SUPPLIER_OPTIONS: SupplierOption[] = [
  {
    id: "sup-1",
    businessId: "biz-retail",
    name: "Dhaka Accessories Hub",
    phone: "01715-881122",
  },
  {
    id: "sup-2",
    businessId: "biz-retail",
    name: "Bengal Cable & Power Co.",
    phone: "01819-334455",
  },
  {
    id: "sup-3",
    businessId: "biz-service",
    name: "Prime Parts & Display BD",
    phone: "01911-776655",
  },
];

const PREVIOUS_BILLS: PurchaseBillItem[] = [
  {
    id: "pur-1",
    businessId: "biz-retail",
    billNo: "PUR-309",
    supplierId: "sup-1",
    supplierName: "Dhaka Accessories Hub",
    supplierPhone: "01715-881122",
    date: "20 Dec 2026",
    items: [
      { name: "PD 20W Fast Charger", sku: "CHG-20W", qty: 50, unitCost: 420 },
      { name: "Braided Type-C Cable (1m)", sku: "CBL-TC01", qty: 100, unitCost: 115 },
    ],
    subtotal: 32500,
    discount: 0,
    total: 32500,
    paid: 14000,
    due: 18500,
    status: "PARTIAL",
  },
  {
    id: "pur-3",
    businessId: "biz-service",
    billNo: "PUR-312",
    supplierId: "sup-3",
    supplierName: "Prime Parts & Display BD",
    supplierPhone: "01911-776655",
    date: "22 Dec 2026",
    items: [
      { name: "iPhone 12 OLED Display", sku: "DSP-IP12", qty: 8, unitCost: 4200 },
      { name: "Redmi Note 11 Battery", sku: "BAT-RN11", qty: 15, unitCost: 680 },
    ],
    subtotal: 43800,
    discount: 0,
    total: 43800,
    paid: 19800,
    due: 24000,
    status: "PARTIAL",
  },
];

export const NewPurchasePage: React.FC = () => {
  const navigate = useNavigate();
  const { items: businesses, activeBusinessId } = useSelector(
    (s: RootState) => s.business
  );

  const activeBusinesses = useMemo(
    () => businesses.filter((b: BusinessItem) => !b.isArchived),
    [businesses]
  );

  const defaultBizId =
    activeBusinessId !== "ALL"
      ? activeBusinessId
      : activeBusinesses[0]?.id ?? "biz-retail";

  const [businessId, setBusinessId] = useState(defaultBizId);
  const [supplierId, setSupplierId] = useState(SUPPLIER_OPTIONS[0]?.id ?? "");
  const [billNo, setBillNo] = useState(
    () => `PUR-${Math.floor(400 + Math.random() * 599)}`
  );
  const [discount, setDiscount] = useState("0");
  const [paid, setPaid] = useState("0");
  const [note, setNote] = useState("");
  const [lines, setLines] = useState<PurchaseLineItem[]>([
    { name: "", sku: "", qty: 1, unitCost: 0 },
  ]);
  const [manualSkuRows, setManualSkuRows] = useState<Record<number, boolean>>({});
  const [error, setError] = useState<string | null>(null);

  const selectedSupplier = useMemo(
    () => SUPPLIER_OPTIONS.find((s) => s.id === supplierId) ?? null,
    [supplierId]
  );

  const previousBillsForSupplier = useMemo(
    () => PREVIOUS_BILLS.filter((b) => b.supplierId === supplierId),
    [supplierId]
  );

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

  const handleLineChange = (idx: number, patch: Partial<PurchaseLineItem>) => {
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
      setError("Add at least one item to save this purchase bill.");
      return;
    }

    const newBill: PurchaseBillItem = {
      id: `pur-${Date.now()}`,
      businessId,
      billNo: billNo.trim() || `PUR-${Date.now().toString().slice(-4)}`,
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
    };

    // Ready for Dexie.js / Redux persistence
    void newBill;
    navigate("/purchases");
  };

  return (
    <div className="max-w-4xl space-y-5">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-text-secondary hover:text-text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      <form
        onSubmit={handleSubmit}
        className="bg-surface-card border border-border-subtle rounded-xl p-5 sm:p-6 space-y-6"
      >
        <div className="flex items-center gap-3 pb-4 border-b border-border-subtle">
          <div className="h-10 w-10 rounded-lg bg-brand-soft text-brand-primary flex items-center justify-center shrink-0">
            <Receipt className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display font-semibold text-lg text-text-primary">
              New Purchase Bill
            </h2>
            <p className="text-xs text-text-muted">
              Select a supplier, add line items with auto SKU, and control paid vs. due.
            </p>
          </div>
        </div>

        {error && (
          <div className="p-3 rounded-lg bg-status-danger-bg text-status-danger-text text-xs font-medium">
            {error}
          </div>
        )}

        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1">
              Business Workspace
            </label>
            <select
              value={businessId}
              onChange={(e) => setBusinessId(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm"
            >
              {activeBusinesses.map((b: BusinessItem) => (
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
              {SUPPLIER_OPTIONS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.phone})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1">
              Bill / Challan #
            </label>
            <input
              value={billNo}
              onChange={(e) => setBillNo(e.target.value.toUpperCase())}
              className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm font-mono uppercase"
            />
          </div>
        </section>

        {previousBillsForSupplier.length > 0 && (
          <section className="p-3.5 rounded-xl bg-surface-canvas border border-border-subtle space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-text-primary">
              <History className="h-3.5 w-3.5 text-brand-primary" />
              Previous Bills from {selectedSupplier?.name} (Click to load items)
            </div>
            <div className="flex flex-wrap gap-2">
              {previousBillsForSupplier.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => handleLoadPreviousBill(b)}
                  className="px-3 py-2 rounded-lg border border-border-subtle bg-surface-card hover:border-brand-primary text-xs text-left"
                >
                  <div className="font-semibold text-text-primary">
                    {b.billNo} • {b.date}
                  </div>
                  <div className="text-[11px] text-text-muted">
                    {b.items.map((i) => `${i.name} (${i.qty})`).join(", ")}
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">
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
                className="col-span-5 sm:col-span-5 h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-xs"
              />
              <div className="col-span-3 relative flex items-center">
                <input
                  value={line.sku ?? ""}
                  onChange={(e) => handleSkuChange(idx, e.target.value)}
                  placeholder="Auto SKU"
                  className="w-full h-10 pl-2.5 pr-7 rounded-lg border border-border-subtle bg-surface-canvas text-xs font-mono uppercase"
                />
                <button
                  type="button"
                  onClick={() => handleRegenerateLineSku(idx)}
                  title="Regenerate SKU"
                  className="absolute right-2 text-text-muted hover:text-brand-primary"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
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
                className="col-span-1 sm:col-span-1 h-10 px-2 rounded-lg border border-border-subtle bg-surface-canvas text-xs"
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
                placeholder="Rate"
                className="col-span-2 sm:col-span-2 h-10 px-2 rounded-lg border border-border-subtle bg-surface-canvas text-xs"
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
                className="col-span-1 h-10 flex items-center justify-center rounded-lg text-text-muted hover:bg-status-danger-bg hover:text-status-danger-text"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-border-subtle">
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1">
              Discount (৳)
            </label>
            <input
              type="number"
              min={0}
              value={discount}
              onChange={(e) => setDiscount(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm"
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
              className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1">
              Note (Optional)
            </label>
            <input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Challan / memo reference"
              className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm"
            />
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-surface-canvas border border-border-subtle text-sm">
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

        <div className="pt-3 border-t border-border-subtle flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5">
          <button
            type="button"
            onClick={() => navigate("/purchases")}
            className="h-10 px-4 rounded-lg border border-border-subtle text-sm font-medium text-text-secondary hover:bg-surface-muted"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="h-10 px-5 rounded-lg bg-brand-primary hover:bg-brand-primary-hover text-white text-sm font-medium"
          >
            Save Purchase Bill
          </button>
        </div>
      </form>
    </div>
  );
};
