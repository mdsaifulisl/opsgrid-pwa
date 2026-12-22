import React from "react";
import { Server, Wifi, WifiOff } from "lucide-react";

interface SyncEndpointCardProps {
  endpointUrl: string;
  onChangeEndpointUrl: (url: string) => void;
  isOnline: boolean;
  onToggleSimulateOffline: () => void;
  activeBusinessLabel: string;
}

export const SyncEndpointCard: React.FC<SyncEndpointCardProps> = ({
  endpointUrl,
  onChangeEndpointUrl,
  isOnline,
  onToggleSimulateOffline,
  activeBusinessLabel,
}) => {
  return (
    <div className="bg-surface-card border border-border-subtle rounded-xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
      <div className="flex items-start sm:items-center gap-3 flex-1 min-w-0">
        <div className="h-10 w-10 rounded-lg bg-surface-canvas border border-border-subtle flex items-center justify-center shrink-0 text-text-secondary">
          <Server className="h-4 w-4" />
        </div>
        <div className="flex-1 min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-semibold text-text-primary">
              Express + Prisma Sync API
            </span>
            <span className="px-2 py-0.5 rounded-md bg-surface-canvas border border-border-subtle font-mono text-[10px] text-text-secondary">
              Scope: {activeBusinessLabel}
            </span>
          </div>
          <input
            value={endpointUrl}
            onChange={(e) => onChangeEndpointUrl(e.target.value)}
            placeholder="https://api.yourdomain.com/api/sync"
            className="w-full max-w-xl h-9 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-xs font-mono focus:outline-none focus:border-brand-primary"
          />
        </div>
      </div>

      <button
        type="button"
        onClick={onToggleSimulateOffline}
        className={`inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-lg text-xs font-semibold border shrink-0 transition ${
          isOnline
            ? "bg-status-paid-bg text-status-paid-text border-transparent"
            : "bg-status-danger-bg text-status-danger-text border-transparent"
        }`}
      >
        {isOnline ? (
          <>
            <Wifi className="h-3.5 w-3.5" />
            Online (Toggle Offline)
          </>
        ) : (
          <>
            <WifiOff className="h-3.5 w-3.5" />
            Offline (Toggle Online)
          </>
        )}
      </button>
    </div>
  );
};
