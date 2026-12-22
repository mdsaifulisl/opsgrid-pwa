import React, { useState } from "react";
import { Building2, Plus, Archive, RotateCcw, Check } from "lucide-react";
import type { BusinessItem } from "../../features/businesses/businessSlice";

interface WorkspaceSettingsCardProps {
  businesses: BusinessItem[];
  activeBusinessId: string;
  onSelectBusiness: (id: string) => void;
  onCreateBusiness: (data: {
    name: string;
    code: string;
    type: "RETAIL" | "SERVICE" | "HYBRID";
  }) => void;
  onToggleArchive: (id: string) => void;
}

export const WorkspaceSettingsCard: React.FC<WorkspaceSettingsCardProps> = ({
  businesses,
  activeBusinessId,
  onSelectBusiness,
  onCreateBusiness,
  onToggleArchive,
}) => {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [type, setType] = useState<"RETAIL" | "SERVICE" | "HYBRID">("RETAIL");
  const [error, setError] = useState<string | null>(null);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanCode = code.trim().toUpperCase();
    if (!cleanName || !cleanCode) {
      setError("Workspace name and short code are required.");
      return;
    }
    onCreateBusiness({ name: cleanName, code: cleanCode, type });
    setName("");
    setCode("");
    setError(null);
  };

  return (
    <div className="bg-surface-card border border-border-subtle rounded-xl p-5 space-y-4">
      <div className="flex items-center gap-2.5 pb-3 border-b border-border-subtle">
        <div className="h-9 w-9 rounded-lg bg-brand-soft text-brand-primary flex items-center justify-center shrink-0">
          <Building2 className="h-4 w-4" />
        </div>
        <div>
          <h3 className="font-display font-semibold text-sm text-text-primary">
            Business Workspaces
          </h3>
          <p className="text-xs text-text-muted">
            Manage multi-tenant outlets and isolate inventory, POS, and ledgers.
          </p>
        </div>
      </div>

      <form
        onSubmit={handleAdd}
        className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end"
      >
        <div className="sm:col-span-5">
          <label className="block text-[11px] font-medium text-text-secondary mb-1">
            New Workspace Name
          </label>
          <input
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError(null);
            }}
            placeholder="e.g. Banani Service Center"
            className="w-full h-9 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-xs"
          />
        </div>
        <div className="sm:col-span-3">
          <label className="block text-[11px] font-medium text-text-secondary mb-1">
            Code
          </label>
          <input
            value={code}
            onChange={(e) => {
              setCode(e.target.value.toUpperCase());
              setError(null);
            }}
            placeholder="BAN-SRV"
            className="w-full h-9 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-xs font-mono uppercase"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-[11px] font-medium text-text-secondary mb-1">
            Mode
          </label>
          <select
            value={type}
            onChange={(e) =>
              setType(e.target.value as "RETAIL" | "SERVICE" | "HYBRID")
            }
            className="w-full h-9 px-2 rounded-lg border border-border-subtle bg-surface-canvas text-xs"
          >
            <option value="RETAIL">RETAIL</option>
            <option value="SERVICE">SERVICE</option>
            <option value="HYBRID">HYBRID</option>
          </select>
        </div>
        <button
          type="submit"
          className="sm:col-span-2 h-9 px-3 rounded-lg bg-brand-primary hover:bg-brand-primary-hover text-white text-xs font-semibold inline-flex items-center justify-center gap-1"
        >
          <Plus className="h-3.5 w-3.5" />
          Add
        </button>
      </form>

      {error && (
        <div className="text-xs text-status-danger-text font-medium">
          {error}
        </div>
      )}

      <div className="divide-y divide-border-subtle border border-border-subtle rounded-xl overflow-hidden">
        {businesses.map((biz) => {
          const isActive = biz.id === activeBusinessId;
          return (
            <div
              key={biz.id}
              className="p-3.5 bg-surface-canvas/40 flex flex-wrap items-center justify-between gap-3 text-xs"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold text-text-primary">
                    {biz.name}
                  </span>
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-surface-card border border-border-subtle text-text-muted">
                    {biz.code}
                  </span>
                  {biz.isArchived && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-status-danger-bg text-status-danger-text">
                      ARCHIVED
                    </span>
                  )}
                </div>
                <div className="text-[11px] text-text-muted mt-0.5">
                  ID: <span className="font-mono">{biz.id}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {!biz.isArchived && (
                  <button
                    type="button"
                    onClick={() => onSelectBusiness(biz.id)}
                    className={`h-8 px-3 rounded-lg text-xs font-medium inline-flex items-center gap-1 border ${
                      isActive
                        ? "bg-brand-soft text-brand-primary border-brand-primary/30"
                        : "bg-surface-card text-text-secondary border-border-subtle hover:border-brand-primary"
                    }`}
                  >
                    {isActive && <Check className="h-3.5 w-3.5" />}
                    {isActive ? "Active" : "Switch"}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => onToggleArchive(biz.id)}
                  className="h-8 px-2.5 rounded-lg border border-border-subtle bg-surface-card text-text-secondary hover:text-text-primary inline-flex items-center gap-1"
                >
                  {biz.isArchived ? (
                    <>
                      <RotateCcw className="h-3.5 w-3.5" />
                      Restore
                    </>
                  ) : (
                    <>
                      <Archive className="h-3.5 w-3.5" />
                      Archive
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
