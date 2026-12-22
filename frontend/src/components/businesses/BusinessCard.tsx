import React from "react";
import {
  Building2,
  Archive,
  RotateCcw,
  CheckCircle2,
  Phone,
  MapPin,
  Wrench,
  ShoppingBag,
} from "lucide-react";
import type { BusinessItem } from "../../features/businesses/businessSlice";

interface BusinessCardProps {
  business: BusinessItem;
  isActive: boolean;
  onSwitch: (id: string) => void;
  onToggleArchive: (id: string) => void;
}

export const BusinessCard: React.FC<BusinessCardProps> = ({
  business,
  isActive,
  onSwitch,
  onToggleArchive,
}) => {
  const modules = business.modules;
  const enabledModules = modules
    ? Object.entries(modules)
        .filter(([, enabled]) => enabled)
        .map(([key]) => key)
    : [];

  return (
    <div
      className={`rounded-xl border p-5 bg-surface-card flex flex-col justify-between gap-4 transition ${
        isActive && !business.isArchived
          ? "border-brand-primary ring-1 ring-brand-primary/20"
          : "border-border-subtle"
      } ${business.isArchived ? "opacity-70" : ""}`}
    >
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-10 w-10 rounded-lg bg-brand-soft text-brand-primary flex items-center justify-center shrink-0">
              {business.type === "SERVICE" ? (
                <Wrench className="h-5 w-5" />
              ) : business.type === "RETAIL" ? (
                <ShoppingBag className="h-5 w-5" />
              ) : (
                <Building2 className="h-5 w-5" />
              )}
            </div>
            <div className="min-w-0">
              <h3 className="font-semibold text-sm text-text-primary truncate">
                {business.name}
              </h3>
              <span className="text-[11px] font-medium text-text-muted">
                {business.type} • {business.currency ?? "BDT"}
              </span>
            </div>
          </div>

          {business.isArchived ? (
            <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-status-pending-bg text-status-pending-text shrink-0">
              Archived
            </span>
          ) : isActive ? (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-status-paid-bg text-status-paid-text shrink-0">
              <CheckCircle2 className="h-3 w-3" /> Active
            </span>
          ) : null}
        </div>

        {(business.phone || business.address) && (
          <div className="space-y-1 text-xs text-text-secondary">
            {business.phone && (
              <div className="flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-text-muted shrink-0" />
                <span className="truncate">{business.phone}</span>
              </div>
            )}
            {business.address && (
              <div className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-text-muted shrink-0" />
                <span className="truncate">{business.address}</span>
              </div>
            )}
          </div>
        )}

        {enabledModules.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {enabledModules.map((mod) => (
              <span
                key={mod}
                className="px-2 py-0.5 rounded-md bg-surface-muted text-[11px] font-medium text-text-secondary capitalize"
              >
                {mod}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 pt-3 border-t border-border-subtle">
        {!business.isArchived && (
          <button
            type="button"
            onClick={() => onSwitch(business.id)}
            className={`flex-1 py-2 rounded-lg text-xs font-medium transition ${
              isActive
                ? "bg-brand-soft text-brand-primary"
                : "bg-brand-primary text-white hover:bg-brand-primary-hover"
            }`}
          >
            {isActive ? "Current Workspace" : "Switch Workspace"}
          </button>
        )}

        <button
          type="button"
          onClick={() => onToggleArchive(business.id)}
          className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-border-subtle text-xs font-medium text-text-secondary hover:bg-surface-muted"
        >
          {business.isArchived ? (
            <>
              <RotateCcw className="h-3.5 w-3.5" /> Restore
            </>
          ) : (
            <>
              <Archive className="h-3.5 w-3.5" /> Archive
            </>
          )}
        </button>
      </div>
    </div>
  );
};
