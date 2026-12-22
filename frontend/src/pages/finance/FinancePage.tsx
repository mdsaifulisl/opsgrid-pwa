import React, { useMemo, useState } from "react";
import { Plus, Search, Download } from "lucide-react";
import { useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import type { BusinessItem } from "../../features/businesses/businessSlice";
import {
  FinanceStatsRow,
  type FinanceEntryType,
  type FinanceLedgerEntry,
} from "../../components/finance/FinanceStatsRow";
import { FinanceLedgerTable } from "../../components/finance/FinanceLedgerTable";
import { FinanceEntryModal } from "../../components/finance/FinanceEntryModal";

const INITIAL_ENTRIES: FinanceLedgerEntry[] = [
  {
    id: "fin-1",
    businessId: "biz-retail",
    date: "Today, 02:15 PM",
    type: "INCOME",
    category: "POS Sales",
    reference: "INV-9040",
    description: "bKash settlement for chargers & cable",
    channel: "BKASH",
    amount: 1500,
  },
  {
    id: "fin-2",
    businessId: "biz-retail",
    date: "20 Dec 2026",
    type: "EXPENSE",
    category: "Supplier Due Payment",
    reference: "PUR-309",
    description: "Partial payment to Dhaka Accessories Hub",
    channel: "BANK",
    amount: 14000,
  },
  {
    id: "fin-3",
    businessId: "biz-retail",
    date: "15 Dec 2026",
    type: "EXPENSE",
    category: "Shop Rent",
    reference: "RNT-DEC",
    description: "Retail counter monthly rent",
    channel: "CASH",
    amount: 18000,
  },
  {
    id: "fin-4",
    businessId: "biz-service",
    date: "Today, 01:20 PM",
    type: "INCOME",
    category: "Service Repair",
    reference: "SRV-1042",
    description: "Advance received for iPhone 12 OLED repair",
    channel: "CASH",
    amount: 3000,
  },
  {
    id: "fin-5",
    businessId: "biz-service",
    date: "18 Dec 2026",
    type: "EXPENSE",
    category: "Staff Salary",
    reference: "SAL-DEC",
    description: "Technician monthly payout",
    channel: "BKASH",
    amount: 16500,
  },
];

// Placeholder receivables/payables per business (sync with CRM/Sales/Purchases stores)
const DUE_SUMMARY_BY_BUSINESS: Record<
  string,
  { receivable: number; payable: number }
> = {
  "biz-retail": { receivable: 6150, payable: 18500 },
  "biz-service": { receivable: 7500, payable: 24000 },
};

type TypeFilter = "ALL" | FinanceEntryType;

export const FinancePage: React.FC = () => {
  const { items: businesses, activeBusinessId } = useSelector(
    (s: RootState) => s.business
  );

  const [entries, setEntries] = useState<FinanceLedgerEntry[]>(INITIAL_ENTRIES);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("ALL");
  const [modalOpen, setModalOpen] = useState(false);

  const activeBusinesses = useMemo(
    () => businesses.filter((b: BusinessItem) => !b.isArchived),
    [businesses]
  );

  const businessNameMap = useMemo(() => {
    const map: Record<string, string> = {};
    businesses.forEach((b: BusinessItem) => {
      map[b.id] = b.name;
    });
    return map;
  }, [businesses]);

  const workspaceEntries = useMemo(
    () =>
      activeBusinessId === "ALL"
        ? entries
        : entries.filter((e) => e.businessId === activeBusinessId),
    [entries, activeBusinessId]
  );

  const filteredEntries = useMemo(() => {
    const q = search.trim().toLowerCase();
    return workspaceEntries.filter((e) => {
      if (typeFilter !== "ALL" && e.type !== typeFilter) return false;
      if (!q) return true;
      return (
        e.category.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q) ||
        (e.reference ?? "").toLowerCase().includes(q) ||
        e.channel.toLowerCase().includes(q)
      );
    });
  }, [workspaceEntries, typeFilter, search]);

  const dueTotals = useMemo(() => {
    if (activeBusinessId === "ALL") {
      return Object.values(DUE_SUMMARY_BY_BUSINESS).reduce(
        (acc, cur) => ({
          receivable: acc.receivable + cur.receivable,
          payable: acc.payable + cur.payable,
        }),
        { receivable: 0, payable: 0 }
      );
    }
    return (
      DUE_SUMMARY_BY_BUSINESS[activeBusinessId] ?? {
        receivable: 0,
        payable: 0,
      }
    );
  }, [activeBusinessId]);

  const categoryBreakdown = useMemo(() => {
    const totals: Record<string, { type: FinanceEntryType; amount: number }> =
      {};
    workspaceEntries.forEach((e) => {
      const key = `${e.type}:${e.category}`;
      if (!totals[key]) {
        totals[key] = { type: e.type, amount: 0 };
      }
      totals[key].amount += e.amount;
    });
    return Object.entries(totals)
      .map(([key, val]) => ({
        key,
        category: key.split(":")[1],
        type: val.type,
        amount: val.amount,
      }))
      .sort((a, b) => b.amount - a.amount);
  }, [workspaceEntries]);

  const defaultBizId =
    activeBusinessId !== "ALL"
      ? activeBusinessId
      : activeBusinesses[0]?.id ?? "biz-retail";

  const handleExportBackup = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      workspace: activeBusinessId,
      entries: workspaceEntries,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `finance-ledger-${activeBusinessId.toLowerCase()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="font-display font-semibold text-lg text-text-primary">
            Finance & Cashflow
          </h2>
          <p className="text-xs text-text-muted">
            Per-business cash inflows, operating expenses, receivable/payable overview, and offline backup.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleExportBackup}
            className="inline-flex items-center justify-center gap-1.5 h-10 px-3.5 rounded-lg border border-border-subtle bg-surface-card hover:bg-surface-muted text-text-primary text-xs font-medium"
          >
            <Download className="h-4 w-4" />
            Export JSON
          </button>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-lg bg-brand-primary hover:bg-brand-primary-hover text-white text-sm font-medium"
          >
            <Plus className="h-4 w-4" />
            Add Entry
          </button>
        </div>
      </div>

      <FinanceStatsRow
        entries={workspaceEntries}
        receivableDue={dueTotals.receivable}
        payableDue={dueTotals.payable}
      />

      {/* Category Breakdown */}
      {categoryBreakdown.length > 0 && (
        <div className="bg-surface-card border border-border-subtle rounded-xl p-4 space-y-3">
          <div className="text-xs font-semibold uppercase tracking-wider text-text-muted">
            Category Summary
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {categoryBreakdown.map((item) => (
              <div
                key={item.key}
                className="p-3 rounded-lg bg-surface-canvas border border-border-subtle"
              >
                <div className="text-[11px] text-text-muted truncate">
                  {item.category}
                </div>
                <div
                  className={`font-display font-bold text-sm mt-0.5 ${
                    item.type === "INCOME"
                      ? "text-status-paid-text"
                      : "text-status-danger-text"
                  }`}
                >
                  {item.type === "INCOME" ? "+" : "-"}৳
                  {item.amount.toLocaleString("en-US")}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filter Bar */}
      <div className="bg-surface-card border border-border-subtle rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search category, description, reference, or channel..."
            className="w-full h-10 pl-9 pr-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm focus:outline-none focus:border-brand-primary"
          />
        </div>

        <div className="inline-flex rounded-lg border border-border-subtle p-0.5 bg-surface-canvas w-fit">
          {(
            [
              { id: "ALL", label: "All" },
              { id: "INCOME", label: "Cash In" },
              { id: "EXPENSE", label: "Cash Out" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setTypeFilter(tab.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium ${
                typeFilter === tab.id
                  ? "bg-surface-card text-text-primary shadow-xs"
                  : "text-text-muted"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <FinanceLedgerTable
        entries={filteredEntries}
        showBusinessColumn={activeBusinessId === "ALL"}
        businessNameMap={businessNameMap}
        onDeleteEntry={(id) =>
          setEntries((prev) => prev.filter((row) => row.id !== id))
        }
      />

      {modalOpen && (
        <FinanceEntryModal
          businesses={activeBusinesses}
          defaultBusinessId={defaultBizId}
          onClose={() => setModalOpen(false)}
          onSave={(newEntry) => {
            setEntries((prev) => [newEntry, ...prev]);
            setModalOpen(false);
          }}
        />
      )}
    </div>
  );
};
