import React from "react";
import { RefreshCw, CheckCircle2, AlertTriangle, Clock } from "lucide-react";

export type SyncEntityType =
  | "SALE"
  | "SERVICE_TICKET"
  | "PRODUCT"
  | "CUSTOMER"
  | "FINANCE";

export type SyncItemStatus = "PENDING" | "SYNCED" | "FAILED";

export interface SyncQueueItem {
  id: string;
  businessId: string;
  entity: SyncEntityType;
  recordId: string;
  operation: "CREATE" | "UPDATE" | "DELETE";
  summary: string;
  queuedAt: string;
  status: SyncItemStatus;
  retryCount: number;
  errorMessage?: string;
}

interface SyncStatsRowProps {
  items: SyncQueueItem[];
  isOnline: boolean;
  lastSyncedAt: string;
}

export const SyncStatsRow: React.FC<SyncStatsRowProps> = ({
  items,
  isOnline,
  lastSyncedAt,
}) => {
  const pendingCount = items.filter((i) => i.status === "PENDING").length;
  const failedCount = items.filter((i) => i.status === "FAILED").length;
  const syncedCount = items.filter((i) => i.status === "SYNCED").length;

  const cards = [
    {
      label: "Pending Queue",
      value: pendingCount,
      sub: isOnline ? "Ready to push" : "Waiting for network",
      icon: Clock,
      tone: "text-status-pending-text bg-status-pending-bg",
    },
    {
      label: "Failed / Conflict",
      value: failedCount,
      sub: failedCount > 0 ? "Needs retry or review" : "No errors",
      icon: AlertTriangle,
      tone: "text-status-danger-text bg-status-danger-bg",
    },
    {
      label: "Synced Records",
      value: syncedCount,
      sub: "PostgreSQL mirrored",
      icon: CheckCircle2,
      tone: "text-status-paid-text bg-status-paid-bg",
    },
    {
      label: "Last Pull / Push",
      value: lastSyncedAt,
      sub: isOnline ? "Device online" : "Offline mode",
      icon: RefreshCw,
      tone: "text-brand-primary bg-brand-soft",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
      {cards.map((c) => {
        const Icon = c.icon;
        return (
          <div
            key={c.label}
            className="bg-surface-card border border-border-subtle rounded-xl p-4 flex items-start justify-between gap-3"
          >
            <div className="min-w-0">
              <div className="text-xs text-text-muted">{c.label}</div>
              <div className="font-display font-bold text-lg text-text-primary mt-1 truncate">
                {c.value}
              </div>
              <div className="text-[11px] text-text-secondary mt-0.5 truncate">
                {c.sub}
              </div>
            </div>
            <div
              className={`h-9 w-9 rounded-lg flex items-center justify-center shrink-0 ${c.tone}`}
            >
              <Icon className="h-4 w-4" />
            </div>
          </div>
        );
      })}
    </div>
  );
};
