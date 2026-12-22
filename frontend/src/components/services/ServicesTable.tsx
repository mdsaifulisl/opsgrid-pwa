import React from "react";
import { Eye, Wallet, Smartphone, Phone, Calendar } from "lucide-react";
import type { ServiceTicketItem, ServiceStatus } from "./ServiceStatsRow";

interface ServicesTableProps {
  tickets: ServiceTicketItem[];
  showBusinessColumn: boolean;
  businessNameMap: Record<string, string>;
  onViewTicket: (ticket: ServiceTicketItem) => void;
  onCollectDue: (ticket: ServiceTicketItem) => void;
  onChangeStatus: (ticketId: string, nextStatus: ServiceStatus) => void;
}

const statusBadgeMap: Record<ServiceStatus, string> = {
  PENDING: "bg-status-pending-bg text-status-pending-text",
  IN_PROGRESS: "bg-brand-soft text-brand-primary",
  READY: "bg-status-partial-bg text-status-partial-text",
  DELIVERED: "bg-status-paid-bg text-status-paid-text",
};

export const ServicesTable: React.FC<ServicesTableProps> = ({
  tickets,
  showBusinessColumn,
  businessNameMap,
  onViewTicket,
  onCollectDue,
  onChangeStatus,
}) => {
  if (tickets.length === 0) {
    return (
      <div className="bg-surface-card border border-border-subtle rounded-xl py-12 text-center text-sm text-text-muted">
        No service tickets match your current filter.
      </div>
    );
  }

  return (
    <>
      {/* Mobile Card View */}
      <div className="grid grid-cols-1 gap-3 md:hidden">
        {tickets.map((t) => (
          <div
            key={t.id}
            className="bg-surface-card border border-border-subtle rounded-xl p-4 space-y-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <button
                  type="button"
                  onClick={() => onViewTicket(t)}
                  className="font-mono font-semibold text-sm text-brand-primary hover:underline"
                >
                  {t.ticketNo}
                </button>
                <div className="text-xs font-semibold text-text-primary mt-0.5 flex items-center gap-1 truncate">
                  <Smartphone className="h-3.5 w-3.5 text-text-muted shrink-0" />
                  {t.device}
                </div>
                <div className="text-[11px] text-text-secondary mt-0.5 truncate">
                  {t.issue}
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-text-muted mt-1">
                  <span>{t.customerName}</span>
                  <span className="inline-flex items-center gap-1 font-mono">
                    <Phone className="h-3 w-3 shrink-0" />
                    {t.customerPhone}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3 w-3 shrink-0" />
                    {t.date}
                  </span>
                </div>
              </div>

              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0 ${
                  statusBadgeMap[t.status]
                }`}
              >
                {t.status}
              </span>
            </div>

            {showBusinessColumn && (
              <div className="text-[11px] text-text-muted">
                Business:{" "}
                <span className="font-medium text-text-secondary">
                  {businessNameMap[t.businessId] ?? t.businessId}
                </span>
              </div>
            )}

            <div className="grid grid-cols-3 gap-2 py-2.5 border-y border-border-subtle text-center">
              <div>
                <div className="text-[10px] text-text-muted uppercase">Total</div>
                <div className="text-xs font-semibold text-text-primary mt-0.5">
                  ৳{t.total.toLocaleString("en-US")}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-text-muted uppercase">Paid</div>
                <div className="text-xs font-semibold text-status-paid-text mt-0.5">
                  ৳{t.paid.toLocaleString("en-US")}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-text-muted uppercase">Due</div>
                <div
                  className={`text-xs font-semibold mt-0.5 ${
                    t.due > 0
                      ? "text-status-danger-text"
                      : "text-text-secondary"
                  }`}
                >
                  ৳{t.due.toLocaleString("en-US")}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <select
                value={t.status}
                onChange={(e) =>
                  onChangeStatus(t.id, e.target.value as ServiceStatus)
                }
                className="h-8 px-2.5 rounded-lg border border-border-subtle bg-surface-canvas text-xs font-medium text-text-primary"
              >
                <option value="PENDING">PENDING</option>
                <option value="IN_PROGRESS">IN_PROGRESS</option>
                <option value="READY">READY</option>
                <option value="DELIVERED">DELIVERED</option>
              </select>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onViewTicket(t)}
                  className="inline-flex items-center gap-1 h-8 px-3 rounded-lg border border-border-subtle text-xs font-medium text-text-primary"
                >
                  <Eye className="h-3.5 w-3.5" />
                  View
                </button>
                {t.due > 0 && (
                  <button
                    type="button"
                    onClick={() => onCollectDue(t)}
                    className="inline-flex items-center gap-1 h-8 px-3 rounded-lg bg-brand-soft text-brand-primary text-xs font-semibold"
                  >
                    <Wallet className="h-3.5 w-3.5" />
                    Collect
                  </button>
                )}
              </div>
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
                <th className="py-3 px-4">Ticket</th>
                {showBusinessColumn && <th className="py-3 px-4">Business</th>}
                <th className="py-3 px-4">Device & Issue</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4 text-right">Total</th>
                <th className="py-3 px-4 text-right">Paid</th>
                <th className="py-3 px-4 text-right">Due</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle text-xs">
              {tickets.map((t) => (
                <tr
                  key={t.id}
                  className="hover:bg-surface-canvas/40 transition"
                >
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="font-mono font-semibold text-text-primary">
                      {t.ticketNo}
                    </div>
                    <div className="text-[11px] text-text-muted">{t.date}</div>
                  </td>

                  {showBusinessColumn && (
                    <td className="py-3 px-4 whitespace-nowrap text-text-secondary">
                      {businessNameMap[t.businessId] ?? t.businessId}
                    </td>
                  )}

                  <td className="py-3 px-4">
                    <div className="font-medium text-text-primary">
                      {t.device}
                    </div>
                    <div className="text-[11px] text-text-muted truncate max-w-[220px]">
                      {t.issue}
                    </div>
                  </td>

                  <td className="py-3 px-4">
                    <div className="font-medium text-text-primary">
                      {t.customerName}
                    </div>
                    <div className="text-[11px] text-text-muted font-mono">
                      {t.customerPhone}
                    </div>
                  </td>

                  <td className="py-3 px-4 text-right font-semibold text-text-primary whitespace-nowrap">
                    ৳{t.total.toLocaleString("en-US")}
                  </td>

                  <td className="py-3 px-4 text-right text-status-paid-text font-medium whitespace-nowrap">
                    ৳{t.paid.toLocaleString("en-US")}
                  </td>

                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <span
                      className={
                        t.due > 0
                          ? "text-status-danger-text font-semibold"
                          : "text-text-muted"
                      }
                    >
                      ৳{t.due.toLocaleString("en-US")}
                    </span>
                  </td>

                  <td className="py-3 px-4 whitespace-nowrap">
                    <select
                      value={t.status}
                      onChange={(e) =>
                        onChangeStatus(t.id, e.target.value as ServiceStatus)
                      }
                      className={`h-7 px-2 rounded-full text-[11px] font-semibold border border-transparent cursor-pointer ${
                        statusBadgeMap[t.status]
                      }`}
                    >
                      <option value="PENDING">PENDING</option>
                      <option value="IN_PROGRESS">IN_PROGRESS</option>
                      <option value="READY">READY</option>
                      <option value="DELIVERED">DELIVERED</option>
                    </select>
                  </td>

                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onViewTicket(t)}
                        className="inline-flex items-center gap-1 h-8 px-2.5 rounded-lg border border-border-subtle hover:border-brand-primary text-text-secondary hover:text-text-primary"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        View
                      </button>

                      {t.due > 0 && (
                        <button
                          type="button"
                          onClick={() => onCollectDue(t)}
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
