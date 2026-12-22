import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Search } from "lucide-react";
import { useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import type { BusinessItem } from "../../features/businesses/businessSlice";
import {
  InventoryStatsRow,
  type InventoryRecord,
  type StockMovement,
} from "../../components/inventory/InventoryStatsRow";
import { StockLevelsTable } from "../../components/inventory/StockLevelsTable";
import { StockAdjustModal } from "../../components/inventory/StockAdjustModal";
import { StockMovementsLog } from "../../components/inventory/StockMovementsLog";

const INITIAL_RECORDS: InventoryRecord[] = [
  {
    id: "inv-1",
    businessId: "biz-retail",
    productName: "PD 20W Fast Charger",
    sku: "CHG-20W",
    category: "Chargers",
    unit: "pcs",
    onHand: 3,
    reserved: 1,
    reorderLevel: 10,
    unitCost: 420,
    lastUpdated: "15m ago",
  },
  {
    id: "inv-2",
    businessId: "biz-retail",
    productName: "Braided Type-C Cable (1m)",
    sku: "CBL-TC01",
    category: "Cables",
    unit: "pcs",
    onHand: 24,
    reserved: 0,
    reorderLevel: 15,
    unitCost: 110,
    lastUpdated: "1h ago",
  },
  {
    id: "inv-3",
    businessId: "biz-retail",
    productName: "Tempered Glass Guard (Universal)",
    sku: "GLS-UNI",
    category: "Protectors",
    unit: "pcs",
    onHand: 0,
    reserved: 0,
    reorderLevel: 20,
    unitCost: 35,
    lastUpdated: "1d ago",
  },
  {
    id: "inv-4",
    businessId: "biz-service",
    productName: "iPhone 12 OLED Display",
    sku: "DSP-IP12",
    category: "Displays",
    unit: "pcs",
    onHand: 1,
    reserved: 1,
    reorderLevel: 5,
    unitCost: 4200,
    lastUpdated: "30m ago",
  },
  {
    id: "inv-5",
    businessId: "biz-service",
    productName: "Redmi Note 11 Battery",
    sku: "BAT-RN11",
    category: "Batteries",
    unit: "pcs",
    onHand: 8,
    reserved: 0,
    reorderLevel: 6,
    unitCost: 680,
    lastUpdated: "3h ago",
  },
];

const INITIAL_MOVEMENTS: StockMovement[] = [
  {
    id: "mov-1",
    businessId: "biz-service",
    sku: "DSP-IP12",
    productName: "iPhone 12 OLED Display",
    type: "SERVICE_USE",
    qtyDelta: -1,
    note: "Assigned to ticket #SRV-1042",
    createdAt: "30m ago",
  },
  {
    id: "mov-2",
    businessId: "biz-retail",
    sku: "CHG-20W",
    productName: "PD 20W Fast Charger",
    type: "SALE",
    qtyDelta: -3,
    note: "POS invoice #INV-8821",
    createdAt: "1h ago",
  },
  {
    id: "mov-3",
    businessId: "biz-retail",
    sku: "CBL-TC01",
    productName: "Braided Type-C Cable (1m)",
    type: "PURCHASE",
    qtyDelta: 20,
    note: "Bill #PUR-309",
    createdAt: "4h ago",
  },
];

type HealthFilter = "ALL" | "LOW" | "OUT";

export const InventoryPage: React.FC = () => {
  const { items: businesses, activeBusinessId } = useSelector(
    (s: RootState) => s.business
  );

  const [records, setRecords] = useState<InventoryRecord[]>(INITIAL_RECORDS);
  const [movements, setMovements] = useState<StockMovement[]>(INITIAL_MOVEMENTS);
  const [search, setSearch] = useState("");
  const [healthFilter, setHealthFilter] = useState<HealthFilter>("ALL");
  const [adjustTarget, setAdjustTarget] = useState<InventoryRecord | null>(null);

  const businessNameMap = useMemo(() => {
    const map: Record<string, string> = {};
    businesses.forEach((b: BusinessItem) => {
      map[b.id] = b.name;
    });
    return map;
  }, [businesses]);

  const workspaceRecords = useMemo(
    () =>
      activeBusinessId === "ALL"
        ? records
        : records.filter((r) => r.businessId === activeBusinessId),
    [records, activeBusinessId]
  );

  const filteredRecords = useMemo(() => {
    const q = search.trim().toLowerCase();
    return workspaceRecords.filter((r) => {
      if (healthFilter === "OUT" && r.onHand > 0) return false;
      if (healthFilter === "LOW" && !(r.onHand > 0 && r.onHand <= r.reorderLevel))
        return false;
      if (!q) return true;
      return (
        r.productName.toLowerCase().includes(q) ||
        r.sku.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q)
      );
    });
  }, [workspaceRecords, healthFilter, search]);

  const workspaceMovements = useMemo(
    () =>
      activeBusinessId === "ALL"
        ? movements
        : movements.filter((m) => m.businessId === activeBusinessId),
    [movements, activeBusinessId]
  );

  const handleApplyAdjustment = ({
    recordId,
    type,
    qty,
    note,
  }: {
    recordId: string;
    type: StockMovement["type"];
    qty: number;
    note: string;
  }) => {
    const target = records.find((r) => r.id === recordId);
    if (!target) return;

    const delta = type === "ADJUST_IN" ? qty : -qty;

    setRecords((prev) =>
      prev.map((r) =>
        r.id === recordId
          ? { ...r, onHand: Math.max(0, r.onHand + delta), lastUpdated: "Just now" }
          : r
      )
    );

    const nextMovement: StockMovement = {
      id: `mov-${Date.now()}`,
      businessId: target.businessId,
      sku: target.sku,
      productName: target.productName,
      type,
      qtyDelta: delta,
      note,
      createdAt: "Just now",
    };

    setMovements((prev) => [nextMovement, ...prev]);
    setAdjustTarget(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="font-display font-semibold text-lg text-text-primary">
            Inventory
          </h2>
          <p className="text-xs text-text-muted">
            Live stock balances, reservations, adjustments, and movement history.
          </p>
        </div>

        <Link
          to="/purchases/new"
          className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-lg bg-brand-primary hover:bg-brand-primary-hover text-white text-sm font-medium"
        >
          <Plus className="h-4 w-4" />
          Stock In / Purchase
        </Link>
      </div>

      <InventoryStatsRow records={workspaceRecords} />

      <div className="bg-surface-card border border-border-subtle rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by item, SKU, or category..."
            className="w-full h-10 pl-9 pr-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm focus:outline-none focus:border-brand-primary"
          />
        </div>

        <div className="inline-flex rounded-lg border border-border-subtle p-0.5 bg-surface-canvas w-fit">
          {(
            [
              { id: "ALL", label: "All" },
              { id: "LOW", label: "Low Stock" },
              { id: "OUT", label: "Out of Stock" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setHealthFilter(tab.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium ${
                healthFilter === tab.id
                  ? "bg-surface-card text-text-primary shadow-xs"
                  : "text-text-muted"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <StockLevelsTable
        records={filteredRecords}
        showBusinessColumn={activeBusinessId === "ALL"}
        businessNameMap={businessNameMap}
        onAdjustClick={(rec) => setAdjustTarget(rec)}
      />

      <StockMovementsLog
        movements={workspaceMovements}
        showBusinessColumn={activeBusinessId === "ALL"}
        businessNameMap={businessNameMap}
      />

      {adjustTarget && (
        <StockAdjustModal
          record={adjustTarget}
          onClose={() => setAdjustTarget(null)}
          onSubmit={handleApplyAdjustment}
        />
      )}
    </div>
  );
};
