import React from "react";
import { X, Phone, MapPin, Calendar, FileText, PackageCheck } from "lucide-react";
import type { SupplierItem } from "./SupplierStatsRow";

export interface SupplierPurchaseBill {
  id: string;
  supplierId: string;
  date: string;
  billNo: string;
  items: string[];
  total: number;
  paid: number;
  due: number;
}

interface SupplierHistoryModalProps {
  supplier: SupplierItem;
  bills: SupplierPurchaseBill[];
  onClose: () => void;
}

export const SupplierHistoryModal: React.FC<SupplierHistoryModalProps> = ({
  supplier,
  bills,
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
          <div className="min-w-0">
            <h3 className="font-display font-semibold text-base text-text-primary truncate">
              {supplier.name}
            </h3>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-text-muted mt-1">
              <span className="inline-flex items-center gap-1">
                <Phone className="h-3.5 w-3.5" />
                {supplier.phone}
              </span>
              {supplier.address && (
                <span className="inline-flex items-center gap-1 truncate">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  {supplier.address}
                </span>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-text-muted hover:bg-surface-muted shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2 p-4 bg-surface-canvas border-b border-border-subtle text-center">
          <div>
            <div className="text-[11px] text-text-muted">Total Purchased</div>
            <div className="text-sm font-bold text-text-primary">
              ৳{supplier.totalPurchased.toLocaleString("en-US")}
            </div>
          </div>
          <div>
            <div className="text-[11px] text-text-muted">Payable Due</div>
            <div
              className={`text-sm font-bold ${
                supplier.totalPayable > 0
                  ? "text-status-danger-text"
                  : "text-text-primary"
              }`}
            >
              ৳{supplier.totalPayable.toLocaleString("en-US")}
            </div>
          </div>
          <div>
            <div className="text-[11px] text-text-muted">Bills</div>
            <div className="text-sm font-bold text-text-primary">
              {supplier.ordersCount}
            </div>
          </div>
        </div>

        <div className="p-4 overflow-y-auto space-y-3 flex-1">
          {bills.length === 0 ? (
            <div className="py-10 text-center text-xs text-text-muted">
              No purchase bills recorded for this supplier yet.
            </div>
          ) : (
            bills.map((bill) => {
              const isPaid = bill.due <= 0;
              return (
                <div
                  key={bill.id}
                  className="p-3.5 rounded-xl border border-border-subtle bg-surface-canvas/60 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="p-1.5 rounded-lg bg-brand-soft text-brand-primary shrink-0">
                        <PackageCheck className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-text-primary flex items-center gap-1.5">
                          <FileText className="h-3 w-3 text-text-muted shrink-0" />
                          {bill.billNo}
                        </div>
                        <div className="text-[11px] text-text-muted flex items-center gap-1 mt-0.5">
                          <Calendar className="h-3 w-3" />
                          {bill.date}
                        </div>
                      </div>
                    </div>

                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-medium shrink-0 ${
                        isPaid
                          ? "bg-status-paid-bg text-status-paid-text"
                          : "bg-status-pending-bg text-status-pending-text"
                      }`}
                    >
                      {isPaid ? "Settled" : `Due ৳${bill.due.toLocaleString("en-US")}`}
                    </span>
                  </div>

                  <ul className="pl-2 space-y-0.5 text-xs text-text-secondary list-disc list-inside">
                    {bill.items.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>

                  <div className="pt-2 border-t border-border-subtle flex items-center justify-between text-xs">
                    <span className="text-text-muted">
                      Paid: ৳{bill.paid.toLocaleString("en-US")}
                    </span>
                    <span className="font-semibold text-text-primary">
                      Total: ৳{bill.total.toLocaleString("en-US")}
                    </span>
                  </div>
                </div>
              );
            })
          )}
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
