import React from "react";
import { ArrowDownLeft, ArrowUpRight, Calendar, Trash2 } from "lucide-react";
import type { FinanceLedgerEntry } from "./FinanceStatsRow";

interface FinanceLedgerTableProps {
  entries: FinanceLedgerEntry[];
  showBusinessColumn: boolean;
  businessNameMap: Record<string, string>;
  onDeleteEntry: (id: string) => void;
}

export const FinanceLedgerTable: React.FC<FinanceLedgerTableProps> = ({
  entries,
  showBusinessColumn,
  businessNameMap,
  onDeleteEntry,
}) => {
  if (entries.length === 0) {
    return (
      <div className="bg-surface-card border border-border-subtle rounded-xl py-12 text-center text-sm text-text-muted">
        No financial entries match your current filter or workspace.
      </div>
    );
  }

  return (
    <>
      {/* Mobile Card View */}
      <div className="grid grid-cols-1 gap-3 md:hidden">
        {entries.map((entry) => {
          const isIncome = entry.type === "INCOME";
          return (
            <div
              key={entry.id}
              className="bg-surface-card border border-border-subtle rounded-xl p-4 space-y-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                        isIncome
                          ? "bg-status-paid-bg text-status-paid-text"
                          : "bg-status-danger-bg text-status-danger-text"
                      }`}
                    >
                      {isIncome ? (
                        <ArrowDownLeft className="h-3 w-3" />
                      ) : (
                        <ArrowUpRight className="h-3 w-3" />
                      )}
                      {entry.type}
                    </span>
                    <span className="text-xs font-semibold text-text-primary truncate">
                      {entry.category}
                    </span>
                  </div>
                  <div className="text-xs text-text-secondary mt-1">
                    {entry.description}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-text-muted mt-1">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {entry.date}
                    </span>
                    <span className="font-mono">{entry.channel}</span>
                    {entry.reference && (
                      <span className="font-mono">• {entry.reference}</span>
                    )}
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div
                    className={`font-display font-bold text-sm ${
                      isIncome
                        ? "text-status-paid-text"
                        : "text-status-danger-text"
                    }`}
                  >
                    {isIncome ? "+" : "-"}৳{entry.amount.toLocaleString("en-US")}
                  </div>
                </div>
              </div>

              {showBusinessColumn && (
                <div className="text-[11px] text-text-muted pt-1 border-t border-border-subtle flex items-center justify-between">
                  <span>
                    Business:{" "}
                    <strong className="text-text-secondary">
                      {businessNameMap[entry.businessId] ?? entry.businessId}
                    </strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => onDeleteEntry(entry.id)}
                    className="p-1 rounded-md text-text-muted hover:bg-status-danger-bg hover:text-status-danger-text"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block bg-surface-card border border-border-subtle rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border-subtle bg-surface-canvas/70 text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                <th className="py-3 px-4">Date</th>
                {showBusinessColumn && <th className="py-3 px-4">Business</th>}
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Description</th>
                <th className="py-3 px-4">Channel</th>
                <th className="py-3 px-4 text-right">Amount</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle text-xs">
              {entries.map((entry) => {
                const isIncome = entry.type === "INCOME";
                return (
                  <tr
                    key={entry.id}
                    className="hover:bg-surface-canvas/40 transition"
                  >
                    <td className="py-3 px-4 whitespace-nowrap text-text-secondary">
                      <div>{entry.date}</div>
                      {entry.reference && (
                        <div className="text-[10px] font-mono text-text-muted">
                          {entry.reference}
                        </div>
                      )}
                    </td>

                    {showBusinessColumn && (
                      <td className="py-3 px-4 whitespace-nowrap text-text-secondary">
                        {businessNameMap[entry.businessId] ?? entry.businessId}
                      </td>
                    )}

                    <td className="py-3 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                          isIncome
                            ? "bg-status-paid-bg text-status-paid-text"
                            : "bg-status-danger-bg text-status-danger-text"
                        }`}
                      >
                        {isIncome ? (
                          <ArrowDownLeft className="h-3 w-3" />
                        ) : (
                          <ArrowUpRight className="h-3 w-3" />
                        )}
                        {entry.type}
                      </span>
                    </td>

                    <td className="py-3 px-4 font-medium text-text-primary whitespace-nowrap">
                      {entry.category}
                    </td>

                    <td className="py-3 px-4 text-text-secondary max-w-[260px] truncate">
                      {entry.description}
                    </td>

                    <td className="py-3 px-4 whitespace-nowrap font-mono text-[11px] text-text-muted">
                      {entry.channel}
                    </td>

                    <td
                      className={`py-3 px-4 text-right font-semibold whitespace-nowrap ${
                        isIncome
                          ? "text-status-paid-text"
                          : "text-status-danger-text"
                      }`}
                    >
                      {isIncome ? "+" : "-"}৳
                      {entry.amount.toLocaleString("en-US")}
                    </td>

                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onDeleteEntry(entry.id)}
                        title="Delete entry"
                        className="p-1.5 rounded-lg text-text-muted hover:bg-status-danger-bg hover:text-status-danger-text"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};
