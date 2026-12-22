/* eslint-disable react-hooks/purity */
import React, { useState } from "react";
import { X, Plus, Trash2 } from "lucide-react";
import type { BusinessItem } from "../../features/businesses/businessSlice";
import type {
  ServicePartItem,
  ServiceStatus,
  ServiceTicketItem,
} from "./ServiceStatsRow";

interface ServiceTicketModalProps {
  businesses: BusinessItem[];
  defaultBusinessId: string;
  onClose: () => void;
  onSave: (ticket: ServiceTicketItem) => void;
}

export const ServiceTicketModal: React.FC<ServiceTicketModalProps> = ({
  businesses,
  defaultBusinessId,
  onClose,
  onSave,
}) => {
  const [businessId, setBusinessId] = useState(defaultBusinessId);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [device, setDevice] = useState("");
  const [issue, setIssue] = useState("");
  const [technician, setTechnician] = useState("");
  const [serviceCharge, setServiceCharge] = useState("500");
  const [paid, setPaid] = useState("0");
  const [status, setStatus] = useState<ServiceStatus>("PENDING");
  const [note, setNote] = useState("");
  const [parts, setParts] = useState<ServicePartItem[]>([
    { name: "", sku: "", qty: 1, cost: 0 },
  ]);
  const [error, setError] = useState<string | null>(null);

  const validParts = parts.filter((p) => p.name.trim().length > 0);
  const partsTotal = validParts.reduce(
    (sum, p) => sum + Math.max(0, p.qty) * Math.max(0, p.cost),
    0
  );
  const labor = Math.max(0, Number(serviceCharge) || 0);
  const total = partsTotal + labor;
  const numericPaid = Math.min(total, Math.max(0, Number(paid) || 0));
  const due = Math.max(0, total - numericPaid);

  const handlePartChange = (idx: number, patch: Partial<ServicePartItem>) => {
    setParts((prev) =>
      prev.map((row, i) => (i === idx ? { ...row, ...patch } : row))
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) {
      setError("Customer name and phone are required.");
      return;
    }
    if (!device.trim() || !issue.trim()) {
      setError("Device model and issue description are required.");
      return;
    }

    onSave({
      id: `srv-${Date.now()}`,
      businessId,
      ticketNo: `SRV-${Math.floor(1000 + Math.random() * 8999)}`,
      date: "Today",
      customerId: `cust-srv-${Date.now()}`,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      device: device.trim(),
      issue: issue.trim(),
      status,
      parts: validParts.map((p) => ({
        ...p,
        name: p.name.trim(),
        sku: p.sku?.trim().toUpperCase() || undefined,
      })),
      serviceCharge: labor,
      total,
      paid: numericPaid,
      due,
      technician: technician.trim() || undefined,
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
              New Service Ticket
            </h3>
            <p className="text-xs text-text-muted">
              Log device intake, replacement parts, labor fee, and advance payment.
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

        <form
          onSubmit={handleSubmit}
          className="p-4 sm:p-5 overflow-y-auto space-y-4"
        >
          {error && (
            <div className="p-2.5 rounded-lg bg-status-danger-bg text-status-danger-text text-xs font-medium">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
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
              <label className="block text-xs font-medium text-text-secondary mb-1">
                Customer Name *
              </label>
              <input
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g. Arif Hossain"
                className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-text-secondary mb-1">
                Phone *
              </label>
              <input
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="017XXXXXXXX"
                className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-text-secondary mb-1">
                Device Model *
              </label>
              <input
                value={device}
                onChange={(e) => setDevice(e.target.value)}
                placeholder="e.g. iPhone 12 / Redmi Note 11"
                className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-text-secondary mb-1">
                Reported Issue *
              </label>
              <input
                value={issue}
                onChange={(e) => setIssue(e.target.value)}
                placeholder="e.g. Display cracked, battery drain"
                className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-text-primary">
                Parts Used
              </span>
              <button
                type="button"
                onClick={() =>
                  setParts((prev) => [
                    ...prev,
                    { name: "", sku: "", qty: 1, cost: 0 },
                  ])
                }
                className="inline-flex items-center gap-1 text-xs font-medium text-brand-primary hover:underline"
              >
                <Plus className="h-3.5 w-3.5" /> Add Part
              </button>
            </div>

            {parts.map((part, idx) => (
              <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                <input
                  value={part.name}
                  onChange={(e) =>
                    handlePartChange(idx, { name: e.target.value })
                  }
                  placeholder="Part name"
                  className="col-span-5 h-9 px-2.5 rounded-lg border border-border-subtle bg-surface-canvas text-xs"
                />
                <input
                  value={part.sku ?? ""}
                  onChange={(e) =>
                    handlePartChange(idx, { sku: e.target.value })
                  }
                  placeholder="SKU"
                  className="col-span-2 h-9 px-2 rounded-lg border border-border-subtle bg-surface-canvas text-xs font-mono"
                />
                <input
                  type="number"
                  min={1}
                  value={part.qty}
                  onChange={(e) =>
                    handlePartChange(idx, {
                      qty: Math.max(1, Number(e.target.value) || 1),
                    })
                  }
                  className="col-span-2 h-9 px-2 rounded-lg border border-border-subtle bg-surface-canvas text-xs"
                />
                <input
                  type="number"
                  min={0}
                  value={part.cost || ""}
                  onChange={(e) =>
                    handlePartChange(idx, {
                      cost: Math.max(0, Number(e.target.value) || 0),
                    })
                  }
                  placeholder="Price ৳"
                  className="col-span-2 h-9 px-2 rounded-lg border border-border-subtle bg-surface-canvas text-xs"
                />
                <button
                  type="button"
                  onClick={() =>
                    setParts((prev) =>
                      prev.length === 1 ? prev : prev.filter((_, i) => i !== idx)
                    )
                  }
                  className="col-span-1 h-9 flex items-center justify-center rounded-lg text-text-muted hover:bg-status-danger-bg hover:text-status-danger-text"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2 border-t border-border-subtle">
            <div>
              <label className="block text-xs font-medium text-text-secondary mb-1">
                Labor Charge (৳)
              </label>
              <input
                type="number"
                min={0}
                value={serviceCharge}
                onChange={(e) => setServiceCharge(e.target.value)}
                className="w-full h-9 px-2.5 rounded-lg border border-border-subtle bg-surface-canvas text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-text-secondary mb-1">
                Advance Paid (৳)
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
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as ServiceStatus)}
                className="w-full h-9 px-2.5 rounded-lg border border-border-subtle bg-surface-canvas text-xs"
              >
                <option value="PENDING">PENDING</option>
                <option value="IN_PROGRESS">IN_PROGRESS</option>
                <option value="READY">READY</option>
                <option value="DELIVERED">DELIVERED</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-text-secondary mb-1">
                Technician
              </label>
              <input
                value={technician}
                onChange={(e) => setTechnician(e.target.value)}
                placeholder="Optional"
                className="w-full h-9 px-2.5 rounded-lg border border-border-subtle bg-surface-canvas text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1">
              Note (Optional)
            </label>
            <input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Warranty terms, accessories received..."
              className="w-full h-9 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-xs"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-surface-canvas text-xs">
            <span>
              Parts: <strong>৳{partsTotal.toLocaleString("en-US")}</strong>
            </span>
            <span>
              Total: <strong>৳{total.toLocaleString("en-US")}</strong>
            </span>
            <span className="text-status-danger-text">
              Due: <strong>৳{due.toLocaleString("en-US")}</strong>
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
              Save Ticket
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
