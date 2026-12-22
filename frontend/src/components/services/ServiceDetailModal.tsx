import React from "react";
import { X, Printer } from "lucide-react";
import type { ServiceTicketItem } from "./ServiceStatsRow";

interface ServiceDetailModalProps {
  ticket: ServiceTicketItem;
  businessName: string;
  onClose: () => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  ticket,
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
              Ticket {ticket.ticketNo}
            </h3>
            <p className="text-xs text-text-muted mt-0.5">
              {businessName} • {ticket.date} • {ticket.status}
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
          <div className="p-3 rounded-xl bg-surface-canvas border border-border-subtle space-y-1">
            <div className="font-semibold text-text-primary">
              {ticket.device} — {ticket.issue}
            </div>
            <div className="text-text-secondary">
              Customer: {ticket.customerName} ({ticket.customerPhone})
            </div>
            {ticket.technician && (
              <div className="text-text-muted">
                Technician: {ticket.technician}
              </div>
            )}
          </div>

          {ticket.parts.length > 0 && (
            <div className="border border-border-subtle rounded-xl overflow-hidden divide-y divide-border-subtle">
              {ticket.parts.map((part, idx) => (
                <div
                  key={`${part.name}-${idx}`}
                  className="p-3 bg-surface-canvas/40 flex items-center justify-between gap-2"
                >
                  <div>
                    <div className="font-medium text-text-primary">
                      {part.name}
                    </div>
                    <div className="text-[11px] text-text-muted font-mono">
                      {part.sku ? `${part.sku} • ` : ""}
                      {part.qty} × ৳{part.cost.toLocaleString("en-US")}
                    </div>
                  </div>
                  <div className="font-semibold text-text-primary">
                    ৳{(part.qty * part.cost).toLocaleString("en-US")}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="space-y-1.5 pt-2 border-t border-border-subtle">
            <div className="flex justify-between text-text-secondary">
              <span>Labor Charge</span>
              <span>৳{ticket.serviceCharge.toLocaleString("en-US")}</span>
            </div>
            <div className="flex justify-between font-bold text-sm text-text-primary">
              <span>Total</span>
              <span>৳{ticket.total.toLocaleString("en-US")}</span>
            </div>
            <div className="flex justify-between text-status-paid-text">
              <span>Paid</span>
              <span>৳{ticket.paid.toLocaleString("en-US")}</span>
            </div>
            <div className="flex justify-between text-status-danger-text font-semibold">
              <span>Due</span>
              <span>৳{ticket.due.toLocaleString("en-US")}</span>
            </div>
          </div>

          {ticket.note && (
            <div className="p-2.5 rounded-lg bg-surface-canvas text-text-secondary">
              Note: {ticket.note}
            </div>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-border-subtle text-xs font-medium text-text-secondary hover:bg-surface-muted"
            >
              <Printer className="h-3.5 w-3.5" />
              Print Slip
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
