import React, { useState } from "react";
import { X } from "lucide-react";
import type { BusinessItem } from "../../features/businesses/businessSlice";
import type {
  FinanceEntryType,
  FinanceLedgerEntry,
  FinancePaymentChannel,
} from "./FinanceStatsRow";

interface FinanceEntryModalProps {
  businesses: BusinessItem[];
  defaultBusinessId: string;
  onClose: () => void;
  onSave: (entry: FinanceLedgerEntry) => void;
}

const INCOME_CATEGORIES = [
  "POS Sales",
  "Service Repair",
  "Due Collection",
  "Other Income",
];

const EXPENSE_CATEGORIES = [
  "Shop Rent",
  "Staff Salary",
  "Electricity & Internet",
  "Supplier Due Payment",
  "Packaging & Supplies",
  "Other Expense",
];

export const FinanceEntryModal: React.FC<FinanceEntryModalProps> = ({
  businesses,
  defaultBusinessId,
  onClose,
  onSave,
}) => {
  const [businessId, setBusinessId] = useState(defaultBusinessId);
  const [type, setType] = useState<FinanceEntryType>("EXPENSE");
  const [category, setCategory] = useState(EXPENSE_CATEGORIES[0]);
  const [channel, setChannel] = useState<FinancePaymentChannel>("CASH");
  const [amount, setAmount] = useState("");
  const [reference, setReference] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleTypeChange = (nextType: FinanceEntryType) => {
    setType(nextType);
    setCategory(
      nextType === "INCOME" ? INCOME_CATEGORIES[0] : EXPENSE_CATEGORIES[0]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = Number(amount);
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError("Enter a valid amount greater than 0.");
      return;
    }
    if (!description.trim()) {
      setError("Description is required.");
      return;
    }

    onSave({
      id: `fin-${Date.now()}`,
      businessId,
      date: "Today",
      type,
      category,
      channel,
      amount: numericAmount,
      reference: reference.trim() || undefined,
      description: description.trim(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-surface-card border border-border-subtle rounded-xl p-5 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 border-b border-border-subtle">
          <div>
            <h3 className="font-display font-semibold text-base text-text-primary">
              Record Cashflow Entry
            </h3>
            <p className="text-xs text-text-muted">
              Log operating expenses, rent, salaries, or manual inflows.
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
          <div className="grid grid-cols-2 gap-2">
            {(["EXPENSE", "INCOME"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => handleTypeChange(t)}
                className={`h-9 rounded-lg text-xs font-semibold border transition ${
                  type === t
                    ? "bg-brand-primary text-white border-brand-primary"
                    : "bg-surface-canvas text-text-secondary border-border-subtle"
                }`}
              >
                {t === "EXPENSE" ? "Cash Out (Expense)" : "Cash In (Income)"}
              </button>
            ))}
          </div>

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

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-text-secondary mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm"
              >
                {(type === "INCOME" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES).map(
                  (cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  )
                )}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-text-secondary mb-1">
                Channel
              </label>
              <select
                value={channel}
                onChange={(e) =>
                  setChannel(e.target.value as FinancePaymentChannel)
                }
                className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm"
              >
                <option value="CASH">CASH</option>
                <option value="BKASH">BKASH</option>
                <option value="CARD">CARD</option>
                <option value="BANK">BANK</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-text-secondary mb-1">
                Amount (৳) *
              </label>
              <input
                type="number"
                min={1}
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value);
                  setError(null);
                }}
                placeholder="0"
                className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-text-secondary mb-1">
                Reference #
              </label>
              <input
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                placeholder="e.g. EXP-104"
                className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1">
              Description *
            </label>
            <input
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                setError(null);
              }}
              placeholder="e.g. December shop rent, technician salary..."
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
              Save Entry
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
