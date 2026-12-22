import React from "react";
import { CheckCircle2, X, Printer } from "lucide-react";
import type { PosCartItem } from "./PosCartPanel";

export interface CompletedSaleReceipt {
  invoiceNo: string;
  businessName: string;
  customerName: string;
  paymentMethod: string;
  items: PosCartItem[];
  subtotal: number;
  discount: number;
  total: number;
  paid: number;
  due: number;
  timestamp: string;
}

interface PosReceiptModalProps {
  receipt: CompletedSaleReceipt;
  onClose: () => void;
}

export const PosReceiptModal: React.FC<PosReceiptModalProps> = ({
  receipt,
  onClose,
}) => {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-surface-card border border-border-subtle rounded-xl p-5 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-2 pb-3 border-b border-border-subtle">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-full bg-status-paid-bg text-status-paid-text">
              <CheckCircle2 className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display font-semibold text-base text-text-primary">
                Sale Completed
              </h3>
              <p className="text-xs text-text-muted font-mono">
                {receipt.invoiceNo} • {receipt.timestamp}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-text-muted hover:bg-surface-muted"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="text-xs space-y-1 text-text-secondary">
          <div>
            Business: <strong className="text-text-primary">{receipt.businessName}</strong>
          </div>
          <div>
            Customer: <strong className="text-text-primary">{receipt.customerName}</strong>
          </div>
          <div>
            Method: <strong className="text-text-primary">{receipt.paymentMethod}</strong>
          </div>
        </div>

        <div className="divide-y divide-border-subtle border border-border-subtle rounded-xl overflow-hidden text-xs">
          {receipt.items.map((item) => (
            <div
              key={item.productId}
              className="p-2.5 bg-surface-canvas/50 flex justify-between gap-2"
            >
              <span className="text-text-primary truncate">
                {item.name} × {item.qty}
              </span>
              <span className="font-semibold text-text-primary shrink-0">
                ৳{(item.price * item.qty).toLocaleString("en-US")}
              </span>
            </div>
          ))}
        </div>

        <div className="space-y-1 text-xs pt-2 border-t border-border-subtle">
          <div className="flex justify-between text-text-secondary">
            <span>Discount</span>
            <span>-৳{receipt.discount.toLocaleString("en-US")}</span>
          </div>
          <div className="flex justify-between font-bold text-sm text-text-primary">
            <span>Total</span>
            <span>৳{receipt.total.toLocaleString("en-US")}</span>
          </div>
          <div className="flex justify-between text-status-paid-text">
            <span>Paid</span>
            <span>৳{receipt.paid.toLocaleString("en-US")}</span>
          </div>
          <div className="flex justify-between text-status-danger-text font-medium">
            <span>Due</span>
            <span>৳{receipt.due.toLocaleString("en-US")}</span>
          </div>
        </div>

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
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
