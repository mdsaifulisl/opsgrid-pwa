import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Search } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import {
  setActiveBusiness,
  toggleArchiveBusiness,
  type BusinessItem,
  type BusinessType,
} from "../../features/businesses/businessSlice";
import { BusinessStatsRow } from "../../components/businesses/BusinessStatsRow";
import { BusinessCard } from "../../components/businesses/BusinessCard";

type StatusFilter = "ALL" | "ACTIVE" | "ARCHIVED";

export const BusinessesPage: React.FC = () => {
  const dispatch = useDispatch();
  const { items, activeBusinessId } = useSelector((s: RootState) => s.business);

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<"ALL" | BusinessType>("ALL");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");

  const filteredBusinesses = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((biz: BusinessItem) => {
      if (statusFilter === "ACTIVE" && biz.isArchived) return false;
      if (statusFilter === "ARCHIVED" && !biz.isArchived) return false;
      if (typeFilter !== "ALL" && biz.type !== typeFilter) return false;
      if (!q) return true;
      return (
        biz.name.toLowerCase().includes(q) ||
        (biz.phone ?? "").toLowerCase().includes(q) ||
        (biz.address ?? "").toLowerCase().includes(q)
      );
    });
  }, [items, search, typeFilter, statusFilter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="font-display font-semibold text-lg text-text-primary">
            Businesses
          </h2>
          <p className="text-xs text-text-muted">
            Switch active workspace, inspect enabled modules, or archive inactive shops.
          </p>
        </div>

        <Link
          to="/businesses/new"
          className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-lg bg-brand-primary hover:bg-brand-primary-hover text-white text-sm font-medium"
        >
          <Plus className="h-4 w-4" />
          New Business
        </Link>
      </div>

      <BusinessStatsRow businesses={items} />

      <div className="bg-surface-card border border-border-subtle rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, phone, or address..."
            className="w-full h-10 pl-9 pr-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm focus:outline-none focus:border-brand-primary"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Filter by business type"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as "ALL" | BusinessType)}
            className="h-10 px-3 rounded-lg border border-border-subtle bg-surface-card text-xs font-medium text-text-primary"
          >
            <option value="ALL">All Types</option>
            <option value="RETAIL">Retail</option>
            <option value="SERVICE">Service</option>
            <option value="HYBRID">Hybrid</option>
            <option value="CUSTOM">Custom</option>
          </select>

          <div className="inline-flex rounded-lg border border-border-subtle p-0.5 bg-surface-canvas">
            {(["ALL", "ACTIVE", "ARCHIVED"] as StatusFilter[]).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium capitalize ${
                  statusFilter === tab
                    ? "bg-surface-card text-text-primary shadow-xs"
                    : "text-text-muted"
                }`}
              >
                {tab.toLowerCase()}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filteredBusinesses.length === 0 ? (
        <div className="bg-surface-card border border-border-subtle rounded-xl py-12 text-center space-y-2">
          <p className="text-sm font-medium text-text-primary">No businesses match your filter</p>
          <p className="text-xs text-text-muted">
            Clear your search/filters or create a new business workspace.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredBusinesses.map((biz: BusinessItem) => (
            <BusinessCard
              key={biz.id}
              business={biz}
              isActive={activeBusinessId === biz.id}
              onSwitch={(id) => dispatch(setActiveBusiness(id))}
              onToggleArchive={(id) => dispatch(toggleArchiveBusiness(id))}
            />
          ))}
        </div>
      )}
    </div>
  );
};
