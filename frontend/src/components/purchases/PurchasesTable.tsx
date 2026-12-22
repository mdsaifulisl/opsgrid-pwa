import React from "react";
import { Eye, Banknote, Calendar, FileText } from "lucide-react";
import type { PurchaseBillItem } from "./PurchaseStatsRow";

interface PurchasesTableProps {
  bills: PurchaseBillItem[];
  showBusinessColumn: boolean;
  businessNameMap: Record<string, string>;
  onViewBill: (bill: PurchaseBillItem) => void;
  onPayDue: (bill: PurchaseBillItem) => void;
}

const STATUS_STYLE: Record<PurchaseBillItem["status"], string> = {
  PAID: "bg-status-paid-bg text-status-paid-text",
  PARTIAL: "bg-status-partial-bg text-status-partial-text",
  DUE: "bg-status-pending-bg text-status-pending-text",
};

export const PurchasesTable: React.FC<PurchasesTableProps> = ({
  bills,
  showBusinessColumn,
  businessNameMap,
  onViewBill,
  onPayDue,
}) => {
  if (bills.length === 0) {
    return (
      <div className="bg-surface-card border border-border-subtle rounded-xl py-12 text-center text-sm text-text-muted">
        No purchase bills match your current filter or workspace.
      </div>
    );
  }

  return (
    <>
      {/* Mobile Card View */}
      <div className="grid grid-cols-1 gap-3 md:hidden">
        {bills.map((bill) => (
          <div
            key={bill.id}
            className="bg-surface-card border border-border-subtle rounded-xl p-4 space-y-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <button
                  type="button"
                  onClick={() => onViewBill(bill)}
                  className="font-mono font-semibold text-sm text-brand-primary hover:underline flex items-center gap-1"
                >
                  <FileText className="h-3.5 w-3.5 shrink-0" />
                  {bill.billNo}
                </button>
                <div className="text-xs font-medium text-text-primary mt-0.5 truncate">
                  {bill.supplierName}
                </div>
                <div className="text-[11px] text-text-muted flex items-center gap-1 mt-0.5">
                  <Calendar className="h-3 w-3 shrink-0" />
                  {bill.date} • {bill.items.length} item(s)
                </div>
              </div>

              <span
                className={`px-2 py-0.5 rounded-full text-[11px] font-medium shrink-0 ${
                  STATUS_STYLE[bill.status]
                }`}
              >
                {bill.status}
              </span>
            </div>

            {showBusinessColumn && (
              <div className="text-[11px] text-text-muted">
                Business:{" "}
                <span className="font-medium text-text-secondary">
                  {businessNameMap[bill.businessId] ?? bill.businessId}
                </span>
              </div>
            )}

            <div className="grid grid-cols-3 gap-2 py-2.5 border-y border-border-subtle text-center">
              <div>
                <div className="text-[10px] text-text-muted uppercase">Total</div>
                <div className="text-xs font-semibold text-text-primary mt-0.5">
                  ৳{bill.total.toLocaleString("en-US")}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-text-muted uppercase">Paid</div>
                <div className="text-xs font-semibold text-text-secondary mt-0.5">
                  ৳{bill.paid.toLocaleString("en-US")}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-text-muted uppercase">Due</div>
                <div
                  className={`text-xs font-semibold mt-0.5 ${
                    bill.due > 0 ? "text-status-danger-text" : "text-text-secondary"
                  }`}
                >
                  ৳{bill.due.toLocaleString("en-US")}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => onViewBill(bill)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-border-subtle text-xs font-medium text-text-primary"
              >
                <Eye className="h-3.5 w-3.5" />
                Details
              </button>
              {bill.due > 0 && (
                <button
                  type="button"
                  onClick={() => onPayDue(bill)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-brand-soft text-brand-primary text-xs font-medium"
                >
                  <Banknote className="h-3.5 w-3.5" />
                  Pay Due
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block bg-surface-card border border-border-subtle rounded-xl overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[780px]">
          <thead>
            <tr className="bg-surface-muted/70 text-[11px] uppercase tracking-wider text-text-muted border-b border-border-subtle">
              <th className="py-3 px-4 font-semibold">Bill #</th>
              <th className="py-3 px-4 font-semibold">Supplier</th>
              {showBusinessColumn && (
                <th className="py-3 px-4 font-semibold">Business</th>
              )}
              <th className="py-3 px-4 font-semibold">Date</th>
              <th className="py-3 px-4 font-semibold text-right">Items</th>
              <th className="py-3 px-4 font-semibold text-right">Total</th>
              <th className="py-3 px-4 font-semibold text-right">Paid</th>
              <th className="py-3 px-4 font-semibold text-right">Due</th>
              <th className="py-3 px-4 font-semibold text-center">Status</th>
              <th className="py-3 px-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle text-sm">
            {bills.map((bill) => (
              <tr key={bill.id} className="hover:bg-surface-canvas/70">
                <td className="py-3 px-4">
                  <button
                    type="button"
                    onClick={() => onViewBill(bill)}
                    className="font-mono text-xs font-semibold text-brand-primary hover:underline"
                  >
                    {bill.billNo}
                  </button>
                </td>
                <td className="py-3 px-4">
                  <div className="font-medium text-text-primary">
                    {bill.supplierName}
                  </div>
                  <div className="text-[11px] text-text-muted">
                    {bill.supplierPhone}
                  </div>
                </td>
                {showBusinessColumn && (
                  <td className="py-3 px-4 text-xs text-text-secondary">
                    {businessNameMap[bill.businessId] ?? bill.businessId}
                  </td>
                )}
                <td className="py-3 px-4 text-xs text-text-secondary">
                  {bill.date}
                </td>
                <td className="py-3 px-4 text-right text-text-secondary">
                  {bill.items.length}
                </td>
                <td className="py-3 px-4 text-right font-medium text-text-primary">
                  ৳{bill.total.toLocaleString("en-US")}
                </td>
                <td className="py-3 px-4 text-right text-text-secondary">
                  ৳{bill.paid.toLocaleString("en-US")}
                </td>
                <td className="py-3 px-4 text-right font-semibold">
                  <span
                    className={
                      bill.due > 0 ? "text-status-danger-text" : "text-text-secondary"
                    }
                  >
                    ৳{bill.due.toLocaleString("en-US")}
                  </span>
                </td>
                <td className="py-3 px-4 text-center">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      STATUS_STYLE[bill.status]
                    }`}
                  >
                    {bill.status}
                  </span>
                </td>
                <td className="py-3 px-4 text-right">
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onViewBill(bill)}
                      title="View bill items"
                      className="p-1.5 rounded-lg border border-border-subtle text-text-secondary hover:bg-surface-muted hover:text-text-primary"
                    >
                      <Eye className="h-3.5 w-3.5" />
                    </button>
                    {bill.due > 0 && (
                      <button
                        type="button"
                        onClick={() => onPayDue(bill)}
                        title="Pay bill due"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-brand-soft text-brand-primary hover:bg-brand-primary hover:text-white text-xs font-medium transition"
                      >
                        <Banknote className="h-3.5 w-3.5" />
                        Pay
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};
