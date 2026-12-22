import React, { useRef } from "react";
import { Database, Download, Upload, RefreshCw } from "lucide-react";
import { Link } from "react-router-dom";

interface StorageBackupCardProps {
  onExportSnapshot: () => void;
  onImportSnapshot: (file: File) => void;
  onResetPreferences: () => void;
}

export const StorageBackupCard: React.FC<StorageBackupCardProps> = ({
  onExportSnapshot,
  onImportSnapshot,
  onResetPreferences,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  return (
    <div className="bg-surface-card border border-border-subtle rounded-xl p-5 space-y-4">
      <div className="flex items-center justify-between gap-3 pb-3 border-b border-border-subtle">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-lg bg-status-paid-bg text-status-paid-text flex items-center justify-center shrink-0">
            <Database className="h-4 w-4" />
          </div>
          <div>
            <h3 className="font-display font-semibold text-sm text-text-primary">
              Offline Storage & Backup
            </h3>
            <p className="text-xs text-text-muted">
              Dexie.js / IndexedDB-ready local snapshot export, import, and sync queue.
            </p>
          </div>
        </div>

        <Link
          to="/sync"
          className="text-xs font-semibold text-brand-primary hover:underline shrink-0"
        >
          Open Sync Queue →
        </Link>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={onExportSnapshot}
          className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-brand-primary hover:bg-brand-primary-hover text-white text-xs font-semibold"
        >
          <Download className="h-3.5 w-3.5" />
          Export JSON Snapshot
        </button>

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-border-subtle bg-surface-canvas hover:bg-surface-muted text-xs font-medium text-text-primary"
        >
          <Upload className="h-3.5 w-3.5" />
          Import JSON
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="application/json"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onImportSnapshot(file);
            e.currentTarget.value = "";
          }}
        />

        <button
          type="button"
          onClick={onResetPreferences}
          className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-border-subtle text-xs font-medium text-status-danger-text hover:bg-status-danger-bg ml-auto"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Reset Defaults
        </button>
      </div>
    </div>
  );
};
