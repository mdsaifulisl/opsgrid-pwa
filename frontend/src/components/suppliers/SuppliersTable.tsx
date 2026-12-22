import React from "react";
import { Phone, MapPin, Banknote, Pencil } from "lucide-react";
import type { SupplierItem } from "./SupplierStatsRow";

interface SuppliersTableProps {
  suppliers: SupplierItem[];
  showBusinessColumn: boolean;
  businessNameMap: Record<string, string>;
  onViewHistory: (supplier: SupplierItem) => void;
  onSettleDue: (supplier: SupplierItem) => void;
  onEdit: (supplier: SupplierItem) => void;
}

export const SuppliersTable: React.FC<SuppliersTableProps> = ({
  suppliers,
  showBusinessColumn,
  businessNameMap,
  onViewHistory,
  onSettleDue,
  onEdit,
}) => {
  if (suppliers.length === 0) {
    return (
      <div className="bg-surface-card border border-border-subtle rounded-xl py-12 text-center text-sm text-text-muted">
        No suppliers match your current filter or workspace.
      </div>
    );
  }

  return (
    <>
      {/* Mobile Card View */}
      <div className="grid grid-cols-1 gap-3 md:hidden">
        {suppliers.map((s) => {
          const hasDue = s.totalPayable > 0;
          return (
            <div
              key={s.id}
              className="bg-surface-card border border-border-subtle rounded-xl p-4 space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <button
                    type="button"
                    onClick={() => onViewHistory(s)}
                    className="text-left font-semibold text-sm text-brand-primary hover:underline truncate block max-w-full"
                  >
                    {s.name}
                  </button>
                  <button
                    type="button"
                    onClick={() => onViewHistory(s)}
                    className="inline-flex items-center gap-1 text-xs text-text-secondary hover:text-brand-primary mt-0.5"
                  >
                    <Phone className="h-3 w-3 text-text-muted" />
                    {s.phone}
                  </button>
                  {s.address && (
                    <div className="text-[11px] text-text-muted flex items-center gap-1 mt-0.5">
                      <MapPin className="h-3 w-3 shrink-0" />
                      <span className="truncate">{s.address}</span>
                    </div>
                  )}
                </div>

                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-medium shrink-0 ${
                    !s.isActive
                      ? "bg-surface-muted text-text-muted"
                      : hasDue
                      ? "bg-status-pending-bg text-status-pending-text"
                      : "bg-status-paid-bg text-status-paid-text"
                  }`}
                >
                  {!s.isActive ? "Inactive" : hasDue ? "Payable" : "Settled"}
                </span>
              </div>

              {showBusinessColumn && (
                <div className="text-[11px] text-text-muted">
                  Business:{" "}
                  <span className="font-medium text-text-secondary">
                    {businessNameMap[s.businessId] ?? s.businessId}
                  </span>
                </div>
              )}

              <div className="grid grid-cols-3 gap-2 py-2.5 border-y border-border-subtle text-center">
                <div>
                  <div className="text-[10px] text-text-muted uppercase">Bills</div>
                  <div className="text-xs font-semibold text-text-primary mt-0.5">
                    {s.ordersCount}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-text-muted uppercase">Purchased</div>
                  <div className="text-xs font-semibold text-text-primary mt-0.5">
                    ৳{s.totalPurchased.toLocaleString("en-US")}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-text-muted uppercase">Payable</div>
                  <div
                    className={`text-xs font-semibold mt-0.5 ${
                      hasDue ? "text-status-danger-text" : "text-text-secondary"
                    }`}
                  >
                    ৳{s.totalPayable.toLocaleString("en-US")}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onViewHistory(s)}
                  className="text-xs font-medium text-brand-primary hover:underline"
                >
                  View Bills History
                </button>
                <div className="inline-flex items-center gap-1.5">
                  {hasDue && (
                    <button
                      type="button"
                      onClick={() => onSettleDue(s)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-brand-soft text-brand-primary text-xs font-medium"
                    >
                      <Banknote className="h-3.5 w-3.5" />
                      Settle
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onEdit(s)}
                    title="Edit supplier"
                    className="p-1.5 rounded-lg border border-border-subtle text-text-secondary"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block bg-surface-card border border-border-subtle rounded-xl overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[780px]">
          <thead>
            <tr className="bg-surface-muted/70 text-[11px] uppercase tracking-wider text-text-muted border-b border-border-subtle">
              <th className="py-3 px-4 font-semibold">Supplier</th>
              <th className="py-3 px-4 font-semibold">Contact</th>
              {showBusinessColumn && (
                <th className="py-3 px-4 font-semibold">Business</th>
              )}
              <th className="py-3 px-4 font-semibold text-right">Bills</th>
              <th className="py-3 px-4 font-semibold text-right">Total Purchased</th>
              <th className="py-3 px-4 font-semibold text-right">Payable Due</th>
              <th className="py-3 px-4 font-semibold text-center">Status</th>
              <th className="py-3 px-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle text-sm">
            {suppliers.map((s) => {
              const hasDue = s.totalPayable > 0;
              return (
                <tr key={s.id} className="hover:bg-surface-canvas/70">
                  <td className="py-3 px-4">
                    <button
                      type="button"
                      onClick={() => onViewHistory(s)}
                      className="font-medium text-brand-primary hover:underline text-left"
                    >
                      {s.name}
                    </button>
                    {s.address && (
                      <div className="text-[11px] text-text-muted flex items-center gap-1 mt-0.5">
                        <MapPin className="h-3 w-3 shrink-0" />
                        <span className="truncate max-w-[200px]">{s.address}</span>
                      </div>
                    )}
                  </td>
                  <td className="py-3 px-4">
                    <button
                      type="button"
                      onClick={() => onViewHistory(s)}
                      className="text-xs font-medium text-text-primary hover:text-brand-primary hover:underline flex items-center gap-1"
                    >
                      <Phone className="h-3 w-3 text-text-muted" />
                      {s.phone}
                    </button>
                    {s.contactPerson && (
                      <div className="text-[11px] text-text-muted truncate max-w-[180px]">
                        {s.contactPerson}
                      </div>
                    )}
                  </td>
                  {showBusinessColumn && (
                    <td className="py-3 px-4 text-xs text-text-secondary">
                      {businessNameMap[s.businessId] ?? s.businessId}
                    </td>
                  )}
                  <td className="py-3 px-4 text-right text-text-secondary">
                    {s.ordersCount}
                  </td>
                  <td className="py-3 px-4 text-right font-medium text-text-primary">
                    ৳{s.totalPurchased.toLocaleString("en-US")}
                  </td>
                  <td className="py-3 px-4 text-right font-semibold">
                    <span
                      className={
                        hasDue ? "text-status-danger-text" : "text-text-secondary"
                      }
                    >
                      ৳{s.totalPayable.toLocaleString("en-US")}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        !s.isActive
                          ? "bg-surface-muted text-text-muted"
                          : hasDue
                          ? "bg-status-pending-bg text-status-pending-text"
                          : "bg-status-paid-bg text-status-paid-text"
                      }`}
                    >
                      {!s.isActive ? "Inactive" : hasDue ? "Payable" : "Settled"}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      {hasDue && (
                        <button
                          type="button"
                          onClick={() => onSettleDue(s)}
                          title="Settle supplier due"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-brand-soft text-brand-primary hover:bg-brand-primary hover:text-white text-xs font-medium transition"
                        >
                          <Banknote className="h-3.5 w-3.5" />
                          Settle
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onEdit(s)}
                        title="Edit supplier"
                        className="p-1.5 rounded-lg border border-border-subtle text-text-secondary hover:bg-surface-muted hover:text-text-primary"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
};
