import React, { useMemo, useState } from "react";
import {
  ShoppingCart,
  Minus,
  Plus,
  Trash2,
  X,
  Banknote,
  UserPlus,
  Search,
  AlertTriangle,
  Check,
} from "lucide-react";

export interface PosCartItem {
  productId: string;
  businessId: string;
  name: string;
  sku: string;
  unit: string;
  price: number;
  maxStock: number;
  qty: number;
}

export interface PosCustomerOption {
  id: string;
  name: string;
  phone: string;
  totalDue?: number;
}

interface PosCartPanelProps {
  items: PosCartItem[];
  customers: PosCustomerOption[];
  selectedCustomerId: string;
  onSelectCustomer: (id: string) => void;
  onCreateCustomer: (data: { name: string; phone: string }) => PosCustomerOption;
  discount: string;
  onChangeDiscount: (val: string) => void;
  paidAmount: string;
  onChangePaidAmount: (val: string) => void;
  paymentMethod: "CASH" | "BKASH" | "CARD" | "DUE";
  onChangePaymentMethod: (method: "CASH" | "BKASH" | "CARD" | "DUE") => void;
  onIncQty: (productId: string) => void;
  onDecQty: (productId: string) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onCheckout: () => void;
  onCloseMobile?: () => void;
}

const normalizePhone = (phone: string) => phone.replace(/[^\d]/g, "");

export const PosCartPanel: React.FC<PosCartPanelProps> = ({
  items,
  customers,
  selectedCustomerId,
  onSelectCustomer,
  onCreateCustomer,
  discount,
  onChangeDiscount,
  paidAmount,
  onChangePaidAmount,
  paymentMethod,
  onChangePaymentMethod,
  onIncQty,
  onDecQty,
  onRemoveItem,
  onClearCart,
  onCheckout,
  onCloseMobile,
}) => {
  const [customerQuery, setCustomerQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [addingNew, setAddingNew] = useState(false);
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  const selectedCustomer = useMemo(
    () => customers.find((c) => c.id === selectedCustomerId) ?? null,
    [customers, selectedCustomerId]
  );

  const matchedCustomers = useMemo(() => {
    const q = customerQuery.trim().toLowerCase();
    const digits = normalizePhone(customerQuery);
    if (!q) return customers.slice(0, 5);
    return customers.filter((c) => {
      const cDigits = normalizePhone(c.phone);
      return (
        c.name.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q) ||
        (digits.length > 0 && cDigits.includes(digits))
      );
    });
  }, [customers, customerQuery]);

  const duplicateCustomer = useMemo(() => {
    const digits = normalizePhone(newPhone);
    if (digits.length < 6) return null;
    return (
      customers.find((c) => normalizePhone(c.phone) === digits) ?? null
    );
  }, [customers, newPhone]);

  const handleOpenNewCustomer = () => {
    setFormError(null);
    const digits = normalizePhone(customerQuery);
    if (digits.length >= 6) {
      setNewPhone(customerQuery.trim());
      setNewName("");
    } else {
      setNewName(customerQuery.trim());
      setNewPhone("");
    }
    setAddingNew(true);
    setShowDropdown(false);
  };

  const handleSaveNewCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = newName.trim();
    const cleanPhone = newPhone.trim();

    if (!cleanName) {
      setFormError("Customer name is required.");
      return;
    }
    if (normalizePhone(cleanPhone).length < 6) {
      setFormError("Valid phone number is required.");
      return;
    }

    if (duplicateCustomer) {
      onSelectCustomer(duplicateCustomer.id);
      setCustomerQuery(`${duplicateCustomer.name} (${duplicateCustomer.phone})`);
      setAddingNew(false);
      setFormError(null);
      return;
    }

    const created = onCreateCustomer({ name: cleanName, phone: cleanPhone });
    onSelectCustomer(created.id);
    setCustomerQuery(`${created.name} (${created.phone})`);
    setAddingNew(false);
    setNewName("");
    setNewPhone("");
    setFormError(null);
  };

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const numericDiscount = Math.max(0, Number(discount) || 0);
  const total = Math.max(0, subtotal - numericDiscount);
  const numericPaid =
    paymentMethod === "DUE"
      ? 0
      : Math.min(total, Math.max(0, Number(paidAmount) || 0));
  const due = Math.max(0, total - numericPaid);

  return (
    <div className="bg-surface-card border border-border-subtle rounded-xl flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border-subtle flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShoppingCart className="h-4 w-4 text-brand-primary" />
          <h3 className="font-display font-semibold text-sm text-text-primary">
            Current Order ({items.reduce((s, i) => s + i.qty, 0)})
          </h3>
        </div>

        <div className="flex items-center gap-2">
          {items.length > 0 && (
            <button
              type="button"
              onClick={onClearCart}
              className="text-xs text-status-danger-text hover:underline"
            >
              Clear
            </button>
          )}
          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              className="p-1 rounded-lg text-text-muted hover:bg-surface-muted lg:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Customer Search + Inline Add */}
      <div className="p-3.5 border-b border-border-subtle bg-surface-canvas/50 space-y-2.5">
        <div className="flex items-center justify-between">
          <label className="text-[11px] font-medium text-text-muted">
            Customer (Search by Phone / Name)
          </label>
          <button
            type="button"
            onClick={handleOpenNewCustomer}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-primary hover:underline"
          >
            <UserPlus className="h-3 w-3" />
            New Customer
          </button>
        </div>

        {!addingNew ? (
          <div className="relative">
            <div className="flex items-center gap-1.5">
              <div className="relative flex-1">
                <Search className="h-3.5 w-3.5 text-text-muted absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  value={
                    selectedCustomer && !showDropdown
                      ? `${selectedCustomer.name} (${selectedCustomer.phone})`
                      : customerQuery
                  }
                  onFocus={() => {
                    setCustomerQuery(selectedCustomer ? selectedCustomer.phone : "");
                    setShowDropdown(true);
                  }}
                  onChange={(e) => {
                    setCustomerQuery(e.target.value);
                    setShowDropdown(true);
                  }}
                  placeholder="Type phone number or name..."
                  className="w-full h-9 pl-8 pr-7 rounded-lg border border-border-subtle bg-surface-card text-xs text-text-primary focus:outline-none focus:border-brand-primary"
                />
                {selectedCustomerId !== "walk-in" && (
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCustomer("walk-in");
                      setCustomerQuery("");
                      setShowDropdown(false);
                    }}
                    title="Reset to Walk-in"
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {showDropdown && (
              <div className="mt-1.5 rounded-lg border border-border-subtle bg-surface-card shadow-sm max-h-44 overflow-y-auto divide-y divide-border-subtle">
                <button
                  type="button"
                  onClick={() => {
                    onSelectCustomer("walk-in");
                    setCustomerQuery("");
                    setShowDropdown(false);
                  }}
                  className="w-full px-3 py-2 text-left text-xs hover:bg-surface-canvas flex items-center justify-between"
                >
                  <span className="font-medium text-text-secondary">
                    Walk-in Customer
                  </span>
                  {selectedCustomerId === "walk-in" && (
                    <Check className="h-3.5 w-3.5 text-brand-primary" />
                  )}
                </button>

                {matchedCustomers.map((c) => {
                  const dueAmt = c.totalDue ?? 0;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        onSelectCustomer(c.id);
                        setCustomerQuery(`${c.name} (${c.phone})`);
                        setShowDropdown(false);
                      }}
                      className="w-full px-3 py-2 text-left text-xs hover:bg-surface-canvas flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="font-medium text-text-primary truncate">
                          {c.name}
                        </div>
                        <div className="text-[11px] text-text-muted font-mono">
                          {c.phone}
                        </div>
                      </div>
                      <span
                        className={`text-[11px] font-semibold shrink-0 ${
                          dueAmt > 0 ? "text-status-danger-text" : "text-status-paid-text"
                        }`}
                      >
                        {dueAmt > 0 ? `Due ৳${dueAmt.toLocaleString("en-US")}` : "No Due"}
                      </span>
                    </button>
                  );
                })}

                {matchedCustomers.length === 0 && (
                  <div className="p-3 text-center space-y-2">
                    <div className="text-[11px] text-text-muted">
                      No customer found for "{customerQuery}".
                    </div>
                    <button
                      type="button"
                      onClick={handleOpenNewCustomer}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-brand-soft text-brand-primary text-[11px] font-semibold"
                    >
                      <UserPlus className="h-3 w-3" />
                      Add "{customerQuery}" as New Customer
                    </button>
                  </div>
                )}
              </div>
            )}

            {selectedCustomer && (selectedCustomer.totalDue ?? 0) > 0 && (
              <div className="mt-2 px-2.5 py-1.5 rounded-lg bg-status-pending-bg text-status-pending-text text-[11px] font-medium flex items-center gap-1.5">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                Previous due: ৳{(selectedCustomer.totalDue ?? 0).toLocaleString("en-US")}
              </div>
            )}
          </div>
        ) : (
          <form
            onSubmit={handleSaveNewCustomer}
            className="p-2.5 rounded-lg border border-border-subtle bg-surface-card space-y-2"
          >
            {formError && (
              <div className="text-[11px] text-status-danger-text font-medium">
                {formError}
              </div>
            )}

            <input
              value={newPhone}
              onChange={(e) => {
                setNewPhone(e.target.value);
                setFormError(null);
              }}
              placeholder="Phone number (e.g. 01711-000111)"
              className="w-full h-8 px-2.5 rounded-md border border-border-subtle bg-surface-canvas text-xs font-mono"
            />

            {duplicateCustomer && (
              <div className="p-2 rounded-md bg-status-danger-bg text-status-danger-text text-[11px] space-y-1.5">
                <div className="font-semibold flex items-center gap-1">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                  Number already exists: {duplicateCustomer.name}
                </div>
                <div>
                  {(duplicateCustomer.totalDue ?? 0) > 0
                    ? `Current Due: ৳${(duplicateCustomer.totalDue ?? 0).toLocaleString("en-US")}`
                    : "No pending due."}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onSelectCustomer(duplicateCustomer.id);
                    setCustomerQuery(
                      `${duplicateCustomer.name} (${duplicateCustomer.phone})`
                    );
                    setAddingNew(false);
                  }}
                  className="px-2 py-1 rounded bg-surface-card text-text-primary font-semibold border border-border-subtle"
                >
                  Use Existing Customer
                </button>
              </div>
            )}

            <input
              value={newName}
              onChange={(e) => {
                setNewName(e.target.value);
                setFormError(null);
              }}
              placeholder="Customer full name"
              className="w-full h-8 px-2.5 rounded-md border border-border-subtle bg-surface-canvas text-xs"
            />

            <div className="flex justify-end gap-1.5 pt-0.5">
              <button
                type="button"
                onClick={() => {
                  setAddingNew(false);
                  setFormError(null);
                }}
                className="h-7 px-2.5 rounded-md border border-border-subtle text-[11px] text-text-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="h-7 px-3 rounded-md bg-brand-primary text-white text-[11px] font-semibold"
              >
                {duplicateCustomer ? "Select Existing" : "Save & Select"}
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Items */}
      <div className="flex-1 overflow-y-auto p-3.5 space-y-2.5 min-h-[180px]">
        {items.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center py-10 text-center text-xs text-text-muted">
            Tap any product to add it to the POS cart.
          </div>
        ) : (
          items.map((item) => (
            <div
              key={item.productId}
              className="p-2.5 rounded-xl border border-border-subtle bg-surface-canvas/60 space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-xs font-medium text-text-primary truncate">
                    {item.name}
                  </div>
                  <div className="text-[11px] text-text-muted">
                    ৳{item.price.toLocaleString("en-US")} / {item.unit}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onRemoveItem(item.productId)}
                  className="p-1 text-text-muted hover:text-status-danger-text"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onDecQty(item.productId)}
                    className="h-7 w-7 rounded-lg border border-border-subtle bg-surface-card flex items-center justify-center text-text-primary"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="w-7 text-center text-xs font-semibold">
                    {item.qty}
                  </span>
                  <button
                    type="button"
                    disabled={item.qty >= item.maxStock}
                    onClick={() => onIncQty(item.productId)}
                    className="h-7 w-7 rounded-lg border border-border-subtle bg-surface-card flex items-center justify-center text-text-primary disabled:opacity-40"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>

                <div className="text-xs font-semibold text-text-primary">
                  ৳{(item.price * item.qty).toLocaleString("en-US")}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Totals & Checkout */}
      <div className="p-4 border-t border-border-subtle bg-surface-canvas/40 space-y-3">
        <div className="grid grid-cols-4 gap-1.5">
          {(["CASH", "BKASH", "CARD", "DUE"] as const).map((method) => (
            <button
              key={method}
              type="button"
              onClick={() => {
                onChangePaymentMethod(method);
                if (
                  method === "CASH" ||
                  method === "BKASH" ||
                  method === "CARD"
                ) {
                  onChangePaidAmount(String(total));
                }
              }}
              className={`h-8 rounded-lg text-[11px] font-semibold border transition ${
                paymentMethod === method
                  ? "bg-brand-primary text-white border-brand-primary"
                  : "bg-surface-card text-text-secondary border-border-subtle"
              }`}
            >
              {method}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label className="block text-[11px] text-text-muted mb-1">
              Discount (৳)
            </label>
            <input
              type="number"
              min={0}
              value={discount}
              onChange={(e) => onChangeDiscount(e.target.value)}
              className="w-full h-9 px-2.5 rounded-lg border border-border-subtle bg-surface-card text-xs"
            />
          </div>
          <div>
            <label className="block text-[11px] text-text-muted mb-1">
              Paid Amount (৳)
            </label>
            <input
              type="number"
              min={0}
              disabled={paymentMethod === "DUE"}
              value={paymentMethod === "DUE" ? "0" : paidAmount}
              onChange={(e) => onChangePaidAmount(e.target.value)}
              className="w-full h-9 px-2.5 rounded-lg border border-border-subtle bg-surface-card text-xs disabled:opacity-50"
            />
          </div>
        </div>

        <div className="space-y-1 text-xs pt-1 border-t border-border-subtle">
          <div className="flex justify-between text-text-secondary">
            <span>Subtotal</span>
            <span>৳{subtotal.toLocaleString("en-US")}</span>
          </div>
          <div className="flex justify-between font-bold text-sm text-text-primary">
            <span>Grand Total</span>
            <span>৳{total.toLocaleString("en-US")}</span>
          </div>
          <div className="flex justify-between text-status-danger-text font-medium">
            <span>Due</span>
            <span>৳{due.toLocaleString("en-US")}</span>
          </div>
        </div>

        <button
          type="button"
          disabled={items.length === 0}
          onClick={onCheckout}
          className="w-full h-10 rounded-lg bg-brand-primary hover:bg-brand-primary-hover disabled:opacity-40 text-white text-sm font-semibold inline-flex items-center justify-center gap-1.5"
        >
          <Banknote className="h-4 w-4" />
          Complete Sale (৳{total.toLocaleString("en-US")})
        </button>
      </div>
    </div>
  );
};


