import React from "react";
import { Eye, Wallet, Calendar, Phone } from "lucide-react";
import type { SaleInvoiceItem } from "./SalesStatsRow";

interface SalesTableProps {
  sales: SaleInvoiceItem[];
  showBusinessColumn: boolean;
  businessNameMap: Record<string, string>;
  onViewSale: (sale: SaleInvoiceItem) => void;
  onCollectDue: (sale: SaleInvoiceItem) => void;
}

const statusBadgeMap = {
  PAID: "bg-status-paid-bg text-status-paid-text",
  PARTIAL: "bg-status-pending-bg text-status-pending-text",
  DUE: "bg-status-danger-bg text-status-danger-text",
};

export const SalesTable: React.FC<SalesTableProps> = ({
  sales,
  showBusinessColumn,
  businessNameMap,
  onViewSale,
  onCollectDue,
}) => {
  if (sales.length === 0) {
    return (
      <div className="bg-surface-card border border-border-subtle rounded-xl py-12 text-center text-sm text-text-muted">
        No sales invoices found for this filter.
      </div>
    );
  }

  return (
    <>
      {/* Mobile Card View */}
      <div className="grid grid-cols-1 gap-3 md:hidden">
        {sales.map((sale) => (
          <div
            key={sale.id}
            className="bg-surface-card border border-border-subtle rounded-xl p-4 space-y-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <button
                  type="button"
                  onClick={() => onViewSale(sale)}
                  className="font-mono font-semibold text-sm text-brand-primary hover:underline"
                >
                  {sale.invoiceNo}
                </button>
                <div className="text-xs font-medium text-text-primary mt-0.5 truncate">
                  {sale.customerName}
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-text-muted mt-0.5">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3 w-3 shrink-0" />
                    {sale.date}
                  </span>
                  {sale.customerPhone && (
                    <span className="inline-flex items-center gap-1 font-mono">
                      <Phone className="h-3 w-3 shrink-0" />
                      {sale.customerPhone}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-col items-end gap-1 shrink-0">
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                    statusBadgeMap[sale.status]
                  }`}
                >
                  {sale.status}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-surface-canvas border border-border-subtle font-mono text-[10px] text-text-secondary">
                  {sale.paymentMethod}
                </span>
              </div>
            </div>

            {showBusinessColumn && (
              <div className="text-[11px] text-text-muted">
                Business:{" "}
                <span className="font-medium text-text-secondary">
                  {businessNameMap[sale.businessId] ?? sale.businessId}
                </span>
              </div>
            )}

            <div className="grid grid-cols-3 gap-2 py-2.5 border-y border-border-subtle text-center">
              <div>
                <div className="text-[10px] text-text-muted uppercase">Total</div>
                <div className="text-xs font-semibold text-text-primary mt-0.5">
                  ৳{sale.total.toLocaleString("en-US")}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-text-muted uppercase">Paid</div>
                <div className="text-xs font-semibold text-status-paid-text mt-0.5">
                  ৳{sale.paid.toLocaleString("en-US")}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-text-muted uppercase">Due</div>
                <div
                  className={`text-xs font-semibold mt-0.5 ${
                    sale.due > 0
                      ? "text-status-danger-text"
                      : "text-text-secondary"
                  }`}
                >
                  ৳{sale.due.toLocaleString("en-US")}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => onViewSale(sale)}
                className="inline-flex items-center gap-1 h-8 px-3 rounded-lg border border-border-subtle text-xs font-medium text-text-primary"
              >
                <Eye className="h-3.5 w-3.5" />
                View
              </button>

              {sale.due > 0 && (
                <button
                  type="button"
                  onClick={() => onCollectDue(sale)}
                  className="inline-flex items-center gap-1 h-8 px-3 rounded-lg bg-brand-soft text-brand-primary text-xs font-semibold"
                >
                  <Wallet className="h-3.5 w-3.5" />
                  Collect
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block bg-surface-card border border-border-subtle rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border-subtle bg-surface-canvas/70 text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                <th className="py-3 px-4">Invoice</th>
                {showBusinessColumn && <th className="py-3 px-4">Business</th>}
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Method</th>
                <th className="py-3 px-4 text-right">Total</th>
                <th className="py-3 px-4 text-right">Paid</th>
                <th className="py-3 px-4 text-right">Due</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle text-xs">
              {sales.map((sale) => (
                <tr
                  key={sale.id}
                  className="hover:bg-surface-canvas/40 transition"
                >
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="font-mono font-semibold text-text-primary">
                      {sale.invoiceNo}
                    </div>
                    <div className="text-[11px] text-text-muted">
                      {sale.date}
                    </div>
                  </td>

                  {showBusinessColumn && (
                    <td className="py-3 px-4 whitespace-nowrap text-text-secondary">
                      {businessNameMap[sale.businessId] ?? sale.businessId}
                    </td>
                  )}

                  <td className="py-3 px-4">
                    <div className="font-medium text-text-primary">
                      {sale.customerName}
                    </div>
                    <div className="text-[11px] text-text-muted font-mono">
                      {sale.customerPhone || "Walk-in"}
                    </div>
                  </td>

                  <td className="py-3 px-4 whitespace-nowrap">
                    <span className="px-2 py-0.5 rounded-md bg-surface-canvas border border-border-subtle font-mono text-[11px] text-text-secondary">
                      {sale.paymentMethod}
                    </span>
                  </td>

                  <td className="py-3 px-4 text-right font-semibold text-text-primary whitespace-nowrap">
                    ৳{sale.total.toLocaleString("en-US")}
                  </td>

                  <td className="py-3 px-4 text-right text-status-paid-text font-medium whitespace-nowrap">
                    ৳{sale.paid.toLocaleString("en-US")}
                  </td>

                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <span
                      className={
                        sale.due > 0
                          ? "text-status-danger-text font-semibold"
                          : "text-text-muted"
                      }
                    >
                      ৳{sale.due.toLocaleString("en-US")}
                    </span>
                  </td>

                  <td className="py-3 px-4 whitespace-nowrap">
                    <span
                      className={`inline-flex px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                        statusBadgeMap[sale.status]
                      }`}
                    >
                      {sale.status}
                    </span>
                  </td>

                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onViewSale(sale)}
                        className="inline-flex items-center gap-1 h-8 px-2.5 rounded-lg border border-border-subtle hover:border-brand-primary text-text-secondary hover:text-text-primary"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        View
                      </button>

                      {sale.due > 0 && (
                        <button
                          type="button"
                          onClick={() => onCollectDue(sale)}
                          className="inline-flex items-center gap-1 h-8 px-2.5 rounded-lg bg-brand-soft text-brand-primary hover:bg-brand-primary hover:text-white font-medium transition"
                        >
                          <Wallet className="h-3.5 w-3.5" />
                          Collect
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};
