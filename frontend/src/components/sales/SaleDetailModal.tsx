import React from "react";
import { X, Printer } from "lucide-react";
import type { SaleInvoiceItem } from "./SalesStatsRow";

interface SaleDetailModalProps {
  sale: SaleInvoiceItem;
  businessName: string;
  onClose: () => void;
}

export const SaleDetailModal: React.FC<SaleDetailModalProps> = ({
  sale,
  businessName,
  onClose,
}) => {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-surface-card border border-border-subtle rounded-xl overflow-hidden shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 sm:p-5 border-b border-border-subtle flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display font-semibold text-base text-text-primary">
              Invoice {sale.invoiceNo}
            </h3>
            <p className="text-xs text-text-muted mt-0.5">
              {businessName} • {sale.date} • {sale.paymentMethod}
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

        <div className="p-4 sm:p-5 space-y-4 text-xs">
          <div className="p-3 rounded-xl bg-surface-canvas border border-border-subtle flex flex-wrap justify-between gap-2">
            <div>
              <div className="text-text-muted">Customer</div>
              <div className="font-semibold text-text-primary">
                {sale.customerName}
              </div>
            </div>
            <div className="text-right">
              <div className="text-text-muted">Phone</div>
              <div className="font-mono text-text-primary">
                {sale.customerPhone || "—"}
              </div>
            </div>
          </div>

          <div className="border border-border-subtle rounded-xl overflow-hidden divide-y divide-border-subtle">
            {sale.items.map((item, idx) => (
              <div
                key={`${item.productId}-${idx}`}
                className="p-3 bg-surface-canvas/40 flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="font-medium text-text-primary truncate">
                    {item.name}
                  </div>
                  <div className="text-[11px] text-text-muted font-mono">
                    {item.sku} • {item.qty} {item.unit} × ৳
                    {item.unitPrice.toLocaleString("en-US")}
                  </div>
                </div>
                <div className="font-semibold text-text-primary shrink-0">
                  ৳{(item.qty * item.unitPrice).toLocaleString("en-US")}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-1.5 pt-2 border-t border-border-subtle">
            <div className="flex justify-between text-text-secondary">
              <span>Subtotal</span>
              <span>৳{sale.subtotal.toLocaleString("en-US")}</span>
            </div>
            <div className="flex justify-between text-text-secondary">
              <span>Discount</span>
              <span>-৳{sale.discount.toLocaleString("en-US")}</span>
            </div>
            <div className="flex justify-between font-bold text-sm text-text-primary">
              <span>Grand Total</span>
              <span>৳{sale.total.toLocaleString("en-US")}</span>
            </div>
            <div className="flex justify-between text-status-paid-text">
              <span>Paid</span>
              <span>৳{sale.paid.toLocaleString("en-US")}</span>
            </div>
            <div className="flex justify-between text-status-danger-text font-semibold">
              <span>Due</span>
              <span>৳{sale.due.toLocaleString("en-US")}</span>
            </div>
          </div>

          {sale.note && (
            <div className="p-2.5 rounded-lg bg-surface-canvas text-text-secondary">
              Note: {sale.note}
            </div>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-border-subtle text-xs font-medium text-text-secondary hover:bg-surface-muted"
            >
              <Printer className="h-3.5 w-3.5" />
              Print
            </button>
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
    </div>
  );
};
