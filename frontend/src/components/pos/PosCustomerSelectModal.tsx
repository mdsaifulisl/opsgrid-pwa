import React, { useMemo, useState } from "react";
import {
  X,
  Search,
  UserPlus,
  AlertTriangle,
  Check,
  UserCheck,
} from "lucide-react";
import type { PosCustomerOption } from "./PosCartPanel";

interface PosCustomerSelectModalProps {
  customers: PosCustomerOption[];
  selectedCustomerId: string;
  allowWalkIn: boolean;
  dueAmount: number;
  onSelectExisting: (customerId: string) => void;
  onCreateAndSelect: (data: { name: string; phone: string }) => void;
  onContinueWalkIn: () => void;
  onClose: () => void;
}

const normalizePhone = (phone: string) => phone.replace(/[^\d]/g, "");

export const PosCustomerSelectModal: React.FC<PosCustomerSelectModalProps> = ({
  customers,
  selectedCustomerId,
  allowWalkIn,
  dueAmount,
  onSelectExisting,
  onCreateAndSelect,
  onContinueWalkIn,
  onClose,
}) => {
  const [mode, setMode] = useState<"SELECT" | "CREATE">("SELECT");
  const [query, setQuery] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | null>(null);

  const filteredCustomers = useMemo(() => {
    const q = query.trim().toLowerCase();
    const digits = normalizePhone(query);
    if (!q) return customers;
    return customers.filter((c) => {
      const cDigits = normalizePhone(c.phone);
      return (
        c.name.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q) ||
        (digits.length > 0 && cDigits.includes(digits))
      );
    });
  }, [customers, query]);

  const duplicateCustomer = useMemo(() => {
    const digits = normalizePhone(phone);
    if (digits.length < 6) return null;
    return (
      customers.find((c) => normalizePhone(c.phone) === digits) ?? null
    );
  }, [customers, phone]);

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanPhone = phone.trim();

    if (!cleanName) {
      setError("Customer name is required.");
      return;
    }
    if (normalizePhone(cleanPhone).length < 6) {
      setError("Valid phone number is required.");
      return;
    }
    if (duplicateCustomer) {
      onSelectExisting(duplicateCustomer.id);
      return;
    }

    onCreateAndSelect({ name: cleanName, phone: cleanPhone });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-surface-card border border-border-subtle rounded-xl overflow-hidden shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-border-subtle flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display font-semibold text-base text-text-primary">
              Select or Create Customer
            </h3>
            <p className="text-xs text-text-muted mt-0.5">
              {dueAmount > 0
                ? `This order has ৳${dueAmount.toLocaleString("en-US")} due. Choose an existing customer or create a new one.`
                : "Choose an existing customer, create a new one, or continue as walk-in."}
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

        {/* Mode Tabs */}
        <div className="px-4 sm:px-5 pt-3 flex gap-2">
          <button
            type="button"
            onClick={() => {
              setMode("SELECT");
              setError(null);
            }}
            className={`flex-1 h-9 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 border transition ${
              mode === "SELECT"
                ? "bg-brand-primary text-white border-brand-primary"
                : "bg-surface-canvas text-text-secondary border-border-subtle"
            }`}
          >
            <UserCheck className="h-3.5 w-3.5" />
            Select Existing
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("CREATE");
              setError(null);
            }}
            className={`flex-1 h-9 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 border transition ${
              mode === "CREATE"
                ? "bg-brand-primary text-white border-brand-primary"
                : "bg-surface-canvas text-text-secondary border-border-subtle"
            }`}
          >
            <UserPlus className="h-3.5 w-3.5" />
            Create New
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-5 space-y-4">
          {mode === "SELECT" ? (
            <>
              <div className="relative">
                <Search className="h-4 w-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by phone number or name..."
                  className="w-full h-10 pl-9 pr-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div className="max-h-60 overflow-y-auto rounded-xl border border-border-subtle divide-y divide-border-subtle">
                {filteredCustomers.length === 0 ? (
                  <div className="p-6 text-center space-y-2.5">
                    <div className="text-xs text-text-muted">
                      No customer matched "{query}".
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const digits = normalizePhone(query);
                        if (digits.length >= 6) setPhone(query.trim());
                        else setName(query.trim());
                        setMode("CREATE");
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-soft text-brand-primary text-xs font-semibold"
                    >
                      <UserPlus className="h-3.5 w-3.5" />
                      Create New Customer
                    </button>
                  </div>
                ) : (
                  filteredCustomers.map((c) => {
                    const dueAmt = c.totalDue ?? 0;
                    const isSelected = c.id === selectedCustomerId;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => onSelectExisting(c.id)}
                        className="w-full px-3.5 py-2.5 text-left hover:bg-surface-canvas flex items-center justify-between gap-3 transition"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-text-primary truncate">
                            {c.name}
                          </div>
                          <div className="text-xs text-text-muted font-mono">
                            {c.phone}
                          </div>
                        </div>

                        <div className="flex items-center gap-2.5 shrink-0">
                          <span
                            className={`text-xs font-semibold ${
                              dueAmt > 0
                                ? "text-status-danger-text"
                                : "text-status-paid-text"
                            }`}
                          >
                            {dueAmt > 0
                              ? `Due ৳${dueAmt.toLocaleString("en-US")}`
                              : "No Due"}
                          </span>
                          {isSelected && (
                            <Check className="h-4 w-4 text-brand-primary" />
                          )}
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </>
          ) : (
            <form onSubmit={handleCreateSubmit} className="space-y-3">
              {error && (
                <div className="p-2.5 rounded-lg bg-status-danger-bg text-status-danger-text text-xs font-medium">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-text-secondary mb-1">
                  Phone Number *
                </label>
                <input
                  autoFocus
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    setError(null);
                  }}
                  placeholder="e.g. 01711-000111"
                  className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm font-mono"
                />
              </div>

              {duplicateCustomer && (
                <div className="p-3 rounded-xl bg-status-danger-bg text-status-danger-text text-xs space-y-2">
                  <div className="font-semibold flex items-center gap-1.5">
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                    This number already exists: {duplicateCustomer.name}
                  </div>
                  <div>
                    {(duplicateCustomer.totalDue ?? 0) > 0
                      ? `Pending Due: ৳${(duplicateCustomer.totalDue ?? 0).toLocaleString("en-US")}`
                      : "No pending due."}
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectExisting(duplicateCustomer.id)}
                    className="px-3 py-1.5 rounded-lg bg-surface-card text-text-primary font-semibold border border-border-subtle"
                  >
                    Select Existing Customer & Complete Sale
                  </button>
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-text-secondary mb-1">
                  Customer Name *
                </label>
                <input
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setError(null);
                  }}
                  placeholder="Full name"
                  className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="h-9 px-3.5 rounded-lg border border-border-subtle text-xs font-medium text-text-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-9 px-4 rounded-lg bg-brand-primary hover:bg-brand-primary-hover text-white text-xs font-semibold"
                >
                  {duplicateCustomer ? "Select Existing" : "Create & Complete Sale"}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 sm:px-5 py-3 border-t border-border-subtle bg-surface-canvas/50 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onClose}
            className="h-9 px-3 rounded-lg border border-border-subtle text-xs font-medium text-text-secondary"
          >
            Cancel
          </button>

          {allowWalkIn && mode === "SELECT" && (
            <button
              type="button"
              onClick={onContinueWalkIn}
              className="h-9 px-3.5 rounded-lg bg-surface-card border border-border-subtle hover:border-brand-primary text-xs font-semibold text-text-primary"
            >
              Continue as Walk-in
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
