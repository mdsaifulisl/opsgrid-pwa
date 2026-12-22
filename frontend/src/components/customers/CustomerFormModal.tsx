import React, { useState } from "react";
import { X } from "lucide-react";
import type { BusinessItem } from "../../features/businesses/businessSlice";
import type { CustomerItem } from "./CustomerStatsRow";

interface CustomerFormModalProps {
  businesses: BusinessItem[];
  defaultBusinessId: string;
  editingCustomer?: CustomerItem | null;
  onClose: () => void;
  onSave: (data: {
    id?: string;
    businessId: string;
    name: string;
    phone: string;
    email?: string;
    address?: string;
    totalDue: number;
    isActive: boolean;
  }) => void;
}

export const CustomerFormModal: React.FC<CustomerFormModalProps> = ({
  businesses,
  defaultBusinessId,
  editingCustomer,
  onClose,
  onSave,
}) => {
  const [businessId, setBusinessId] = useState(
    editingCustomer?.businessId ?? defaultBusinessId
  );
  const [name, setName] = useState(editingCustomer?.name ?? "");
  const [phone, setPhone] = useState(editingCustomer?.phone ?? "");
  const [email, setEmail] = useState(editingCustomer?.email ?? "");
  const [address, setAddress] = useState(editingCustomer?.address ?? "");
  const [totalDue, setTotalDue] = useState(
    editingCustomer ? String(editingCustomer.totalDue) : "0"
  );
  const [isActive, setIsActive] = useState(editingCustomer?.isActive ?? true);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Customer name is required.");
      return;
    }
    if (!phone.trim()) {
      setError("Phone number is required.");
      return;
    }

    onSave({
      id: editingCustomer?.id,
      businessId,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
      address: address.trim() || undefined,
      totalDue: Math.max(0, Number(totalDue) || 0),
      isActive,
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-surface-card border border-border-subtle rounded-xl p-5 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-border-subtle">
          <h3 className="font-display font-semibold text-base text-text-primary">
            {editingCustomer ? "Edit Customer" : "Add New Customer"}
          </h3>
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
              Business Workspace
            </label>
            <select
              value={businessId}
              onChange={(e) => setBusinessId(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm"
            >
              {businesses.map((biz) => (
                <option key={biz.id} value={biz.id}>
                  {biz.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1">
              Full Name *
            </label>
            <input
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError(null);
              }}
              placeholder="e.g. Rahim Mia"
              className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-text-secondary mb-1">
                Phone *
              </label>
              <input
                required
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setError(null);
                }}
                placeholder="01XXXXXXXXX"
                className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-text-secondary mb-1">
                Opening / Current Due (৳)
              </label>
              <input
                type="number"
                min={0}
                value={totalDue}
                onChange={(e) => setTotalDue(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1">
              Email (Optional)
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="customer@example.com"
              className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1">
              Address
            </label>
            <input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Area, road, or shop..."
              className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm"
            />
          </div>

          <label className="inline-flex items-center gap-2 text-xs font-medium text-text-primary cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="h-4 w-4 rounded accent-brand-primary"
            />
            Active customer
          </label>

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
              {editingCustomer ? "Update Customer" : "Save Customer"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
