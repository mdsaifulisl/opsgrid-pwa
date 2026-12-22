import React from "react";
import { RotateCcw, Trash2, Database } from "lucide-react";
import type { SyncQueueItem, SyncItemStatus } from "./SyncStatsRow";

interface SyncQueueTableProps {
  items: SyncQueueItem[];
  showBusinessColumn: boolean;
  businessNameMap: Record<string, string>;
  onRetryItem: (id: string) => void;
  onRemoveItem: (id: string) => void;
}

const badgeMap: Record<SyncItemStatus, string> = {
  PENDING: "bg-status-pending-bg text-status-pending-text",
  FAILED: "bg-status-danger-bg text-status-danger-text",
  SYNCED: "bg-status-paid-bg text-status-paid-text",
};

export const SyncQueueTable: React.FC<SyncQueueTableProps> = ({
  items,
  showBusinessColumn,
  businessNameMap,
  onRetryItem,
  onRemoveItem,
}) => {
  if (items.length === 0) {
    return (
      <div className="bg-surface-card border border-border-subtle rounded-xl py-12 text-center text-sm text-text-muted">
        No queued sync mutations for this workspace or filter.
      </div>
    );
  }

  return (
    <>
      {/* Mobile Card View */}
      <div className="grid grid-cols-1 gap-3 md:hidden">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-surface-card border border-border-subtle rounded-xl p-4 space-y-2.5"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded-md bg-surface-canvas border border-border-subtle text-text-primary">
                    {item.entity}
                  </span>
                  <span className="font-mono text-[10px] text-text-muted">
                    {item.operation} • {item.recordId}
                  </span>
                </div>
                <div className="text-xs font-medium text-text-primary mt-1.5">
                  {item.summary}
                </div>
                <div className="text-[11px] text-text-muted mt-0.5">
                  {item.queuedAt} • Retries: {item.retryCount}
                </div>
              </div>

              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0 ${
                  badgeMap[item.status]
                }`}
              >
                {item.status}
              </span>
            </div>

            {item.errorMessage && (
              <div className="p-2 rounded-lg bg-status-danger-bg text-status-danger-text text-[11px]">
                {item.errorMessage}
              </div>
            )}

            {showBusinessColumn && (
              <div className="text-[11px] text-text-muted">
                Business:{" "}
                <strong className="text-text-secondary">
                  {businessNameMap[item.businessId] ?? item.businessId}
                </strong>
              </div>
            )}

            <div className="flex items-center justify-end gap-2 pt-1">
              {item.status !== "SYNCED" && (
                <button
                  type="button"
                  onClick={() => onRetryItem(item.id)}
                  className="inline-flex items-center gap-1 h-8 px-3 rounded-lg bg-brand-soft text-brand-primary text-xs font-semibold"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Retry
                </button>
              )}
              <button
                type="button"
                onClick={() => onRemoveItem(item.id)}
                className="inline-flex items-center gap-1 h-8 px-2.5 rounded-lg border border-border-subtle text-xs text-text-muted hover:text-status-danger-text"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Remove
              </button>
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
                <th className="py-3 px-4">Entity & Op</th>
                {showBusinessColumn && <th className="py-3 px-4">Business</th>}
                <th className="py-3 px-4">Summary</th>
                <th className="py-3 px-4">Queued</th>
                <th className="py-3 px-4 text-center">Retries</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle text-xs">
              {items.map((item) => (
                <tr
                  key={item.id}
                  className="hover:bg-surface-canvas/40 transition"
                >
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5 font-mono font-semibold text-text-primary">
                      <Database className="h-3.5 w-3.5 text-text-muted" />
                      {item.entity}
                    </div>
                    <div className="text-[10px] font-mono text-text-muted">
                      {item.operation} • {item.recordId}
                    </div>
                  </td>

                  {showBusinessColumn && (
                    <td className="py-3 px-4 whitespace-nowrap text-text-secondary">
                      {businessNameMap[item.businessId] ?? item.businessId}
                    </td>
                  )}

                  <td className="py-3 px-4 max-w-[280px]">
                    <div className="font-medium text-text-primary truncate">
                      {item.summary}
                    </div>
                    {item.errorMessage && (
                      <div className="text-[10px] text-status-danger-text truncate">
                        {item.errorMessage}
                      </div>
                    )}
                  </td>

                  <td className="py-3 px-4 whitespace-nowrap text-text-muted">
                    {item.queuedAt}
                  </td>

                  <td className="py-3 px-4 text-center font-mono text-text-secondary">
                    {item.retryCount}
                  </td>

                  <td className="py-3 px-4 whitespace-nowrap">
                    <span
                      className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                        badgeMap[item.status]
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5">
                      {item.status !== "SYNCED" && (
                        <button
                          type="button"
                          onClick={() => onRetryItem(item.id)}
                          className="inline-flex items-center gap-1 h-8 px-2.5 rounded-lg bg-brand-soft text-brand-primary hover:bg-brand-primary hover:text-white font-medium transition"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          Retry
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        className="p-1.5 rounded-lg text-text-muted hover:bg-status-danger-bg hover:text-status-danger-text"
                        title="Remove entry"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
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
