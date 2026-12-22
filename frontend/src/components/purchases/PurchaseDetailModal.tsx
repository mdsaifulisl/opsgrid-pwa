import React from "react";
import { X, FileText, Phone, Calendar } from "lucide-react";
import type { PurchaseBillItem } from "./PurchaseStatsRow";

interface PurchaseDetailModalProps {
  bill: PurchaseBillItem;
  businessName: string;
  onClose: () => void;
}

export const PurchaseDetailModal: React.FC<PurchaseDetailModalProps> = ({
  bill,
  businessName,
  onClose,
}) => {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[85vh] flex flex-col bg-surface-card border border-border-subtle rounded-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 sm:p-5 border-b border-border-subtle flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-brand-primary" />
              <h3 className="font-display font-semibold text-base text-text-primary">
                {bill.billNo}
              </h3>
            </div>
            <p className="text-xs text-text-muted mt-0.5">
              {bill.supplierName} • {businessName}
            </p>
            <div className="flex flex-wrap items-center gap-3 text-[11px] text-text-muted mt-1">
              <span className="inline-flex items-center gap-1">
                <Phone className="h-3 w-3" />
                {bill.supplierPhone}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {bill.date}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-text-muted hover:bg-surface-muted"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-4 overflow-y-auto space-y-3 flex-1">
          <div className="divide-y divide-border-subtle border border-border-subtle rounded-xl overflow-hidden">
            {bill.items.map((item, idx) => (
              <div
                key={idx}
                className="p-3 bg-surface-canvas/50 flex items-center justify-between gap-3 text-xs"
              >
                <div className="min-w-0">
                  <div className="font-medium text-text-primary truncate">
                    {item.name}
                  </div>
                  <div className="text-[11px] text-text-muted">
                    {item.sku ? `SKU: ${item.sku} • ` : ""}
                    {item.qty} × ৳{item.unitCost.toLocaleString("en-US")}
                  </div>
                </div>
                <div className="font-semibold text-text-primary shrink-0">
                  ৳{(item.qty * item.unitCost).toLocaleString("en-US")}
                </div>
              </div>
            ))}
          </div>

          {bill.note && (
            <div className="p-3 rounded-lg bg-surface-canvas text-xs text-text-secondary">
              <span className="font-semibold text-text-primary">Note: </span>
              {bill.note}
            </div>
          )}

          <div className="space-y-1.5 pt-2 border-t border-border-subtle text-xs">
            <div className="flex justify-between text-text-secondary">
              <span>Subtotal</span>
              <span>৳{bill.subtotal.toLocaleString("en-US")}</span>
            </div>
            <div className="flex justify-between text-text-secondary">
              <span>Discount</span>
              <span>-৳{bill.discount.toLocaleString("en-US")}</span>
            </div>
            <div className="flex justify-between font-semibold text-text-primary text-sm pt-1">
              <span>Total Bill</span>
              <span>৳{bill.total.toLocaleString("en-US")}</span>
            </div>
            <div className="flex justify-between text-status-paid-text">
              <span>Paid</span>
              <span>৳{bill.paid.toLocaleString("en-US")}</span>
            </div>
            <div className="flex justify-between font-semibold text-status-danger-text">
              <span>Due</span>
              <span>৳{bill.due.toLocaleString("en-US")}</span>
            </div>
          </div>
        </div>

        <div className="p-3.5 border-t border-border-subtle flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="h-9 px-4 rounded-lg bg-brand-primary hover:bg-brand-primary-hover text-white text-xs font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
