import React, { useMemo, useState } from "react";
import { RefreshCw, Trash2, Search } from "lucide-react";
import { useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import type { BusinessItem } from "../../features/businesses/businessSlice";
import {
  SyncStatsRow,
  type SyncItemStatus,
  type SyncQueueItem,
} from "../../components/sync/SyncStatsRow";
import { SyncEndpointCard } from "../../components/sync/SyncEndpointCard";
import { SyncQueueTable } from "../../components/sync/SyncQueueTable";

const INITIAL_QUEUE: SyncQueueItem[] = [
  {
    id: "q-1",
    businessId: "biz-retail",
    entity: "SALE",
    recordId: "INV-9041",
    operation: "CREATE",
    summary: "POS invoice ৳1,450 (Due) • Rahim Mia",
    queuedAt: "2 mins ago",
    status: "PENDING",
    retryCount: 0,
  },
  {
    id: "q-2",
    businessId: "biz-service",
    entity: "SERVICE_TICKET",
    recordId: "SRV-1042",
    operation: "UPDATE",
    summary: "Status IN_PROGRESS • iPhone 12 OLED display",
    queuedAt: "14 mins ago",
    status: "FAILED",
    retryCount: 2,
    errorMessage: "504 Gateway Timeout from sync endpoint",
  },
  {
    id: "q-3",
    businessId: "biz-retail",
    entity: "PRODUCT",
    recordId: "p-1",
    operation: "UPDATE",
    summary: "Stock movement -2 pcs • PD 20W Fast Charger",
    queuedAt: "1 hour ago",
    status: "SYNCED",
    retryCount: 0,
  },
  {
    id: "q-4",
    businessId: "biz-service",
    entity: "FINANCE",
    recordId: "fin-4",
    operation: "CREATE",
    summary: "Cash in ৳3,000 • Advance for SRV-1042",
    queuedAt: "2 hours ago",
    status: "SYNCED",
    retryCount: 0,
  },
];

type StatusFilter = "ALL" | SyncItemStatus;

export const SyncPage: React.FC = () => {
  const { items: businesses, activeBusinessId } = useSelector(
    (s: RootState) => s.business
  );

  const [queue, setQueue] = useState<SyncQueueItem[]>(INITIAL_QUEUE);
  const [endpointUrl, setEndpointUrl] = useState(
    "https://api.example.com/api/v1/sync/push"
  );
  const [isOnline, setIsOnline] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState("Today, 05:40 PM");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");
  const [banner, setBanner] = useState<string | null>(null);

  const businessNameMap = useMemo(() => {
    const map: Record<string, string> = {};
    businesses.forEach((b: BusinessItem) => {
      map[b.id] = b.name;
    });
    return map;
  }, [businesses]);

  const workspaceQueue = useMemo(
    () =>
      activeBusinessId === "ALL"
        ? queue
        : queue.filter((q) => q.businessId === activeBusinessId),
    [queue, activeBusinessId]
  );

  const filteredQueue = useMemo(() => {
    const q = search.trim().toLowerCase();
    return workspaceQueue.filter((item) => {
      if (statusFilter !== "ALL" && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.entity.toLowerCase().includes(q) ||
        item.recordId.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q)
      );
    });
  }, [workspaceQueue, statusFilter, search]);

  const handleSyncNow = () => {
    if (!isOnline) {
      setBanner("Cannot push while offline. Switch to Online to flush the queue.");
      return;
    }

    setIsSyncing(true);
    setBanner(null);

    window.setTimeout(() => {
      setQueue((prev) =>
        prev.map((row) => {
          const inScope =
            activeBusinessId === "ALL" || row.businessId === activeBusinessId;
          if (!inScope || row.status === "SYNCED") return row;
          return {
            ...row,
            status: "SYNCED",
            errorMessage: undefined,
          };
        })
      );
      const now = new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
      setLastSyncedAt(`Today, ${now}`);
      setIsSyncing(false);
      setBanner("Push/pull sync completed for active workspace.");
    }, 500);
  };

  const handleRetryItem = (id: string) => {
    if (!isOnline) {
      setBanner("Device is offline. Queued retry will wait until online.");
      setQueue((prev) =>
        prev.map((row) =>
          row.id === id
            ? { ...row, status: "PENDING", retryCount: row.retryCount + 1 }
            : row
        )
      );
      return;
    }

    setQueue((prev) =>
      prev.map((row) =>
        row.id === id
          ? {
              ...row,
              status: "SYNCED",
              retryCount: row.retryCount + 1,
              errorMessage: undefined,
            }
          : row
      )
    );
    setBanner(`Synced record ${id}.`);
  };

  const handleClearSynced = () => {
    setQueue((prev) =>
      prev.filter((row) => {
        const inScope =
          activeBusinessId === "ALL" || row.businessId === activeBusinessId;
        return !(inScope && row.status === "SYNCED");
      })
    );
  };

  const activeBusinessLabel =
    activeBusinessId === "ALL"
      ? "All Businesses"
      : businessNameMap[activeBusinessId] ?? activeBusinessId;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="font-display font-semibold text-lg text-text-primary">
            Offline Sync Queue
          </h2>
          <p className="text-xs text-text-muted">
            Push local IndexedDB/SQLite mutations to PostgreSQL, inspect failures, and pull remote changes.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleClearSynced}
            className="inline-flex items-center justify-center gap-1.5 h-10 px-3.5 rounded-lg border border-border-subtle bg-surface-card hover:bg-surface-muted text-xs font-medium text-text-secondary"
          >
            <Trash2 className="h-4 w-4" />
            Clear Synced
          </button>

          <button
            type="button"
            onClick={handleSyncNow}
            disabled={isSyncing}
            className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-lg bg-brand-primary hover:bg-brand-primary-hover disabled:opacity-60 text-white text-sm font-medium"
          >
            <RefreshCw
              className={`h-4 w-4 ${isSyncing ? "animate-spin" : ""}`}
            />
            {isSyncing ? "Syncing..." : "Sync Now"}
          </button>
        </div>
      </div>

      {banner && (
        <div className="p-3 rounded-xl bg-brand-soft text-brand-primary text-xs font-medium">
          {banner}
        </div>
      )}

      <SyncStatsRow
        items={workspaceQueue}
        isOnline={isOnline}
        lastSyncedAt={lastSyncedAt}
      />

      <SyncEndpointCard
        endpointUrl={endpointUrl}
        onChangeEndpointUrl={setEndpointUrl}
        isOnline={isOnline}
        onToggleSimulateOffline={() => setIsOnline((prev) => !prev)}
        activeBusinessLabel={activeBusinessLabel}
      />

      <div className="bg-surface-card border border-border-subtle rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search entity, record ID, or summary..."
            className="w-full h-10 pl-9 pr-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm focus:outline-none focus:border-brand-primary"
          />
        </div>

        <div className="inline-flex rounded-lg border border-border-subtle p-0.5 bg-surface-canvas w-fit">
          {(
            [
              { id: "ALL", label: "All" },
              { id: "PENDING", label: "Pending" },
              { id: "FAILED", label: "Failed" },
              { id: "SYNCED", label: "Synced" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium ${
                statusFilter === tab.id
                  ? "bg-surface-card text-text-primary shadow-xs"
                  : "text-text-muted"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <SyncQueueTable
        items={filteredQueue}
        showBusinessColumn={activeBusinessId === "ALL"}
        businessNameMap={businessNameMap}
        onRetryItem={handleRetryItem}
        onRemoveItem={(id) =>
          setQueue((prev) => prev.filter((row) => row.id !== id))
        }
      />
    </div>
  );
};
