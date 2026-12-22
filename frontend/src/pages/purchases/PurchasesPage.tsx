import React, { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import { useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import type { BusinessItem } from "../../features/businesses/businessSlice";
import {
  PurchaseStatsRow,
  type PurchaseBillItem,
  type PurchaseStatus,
} from "../../components/purchases/PurchaseStatsRow";
import { PurchasesTable } from "../../components/purchases/PurchasesTable";
import { PurchaseDetailModal } from "../../components/purchases/PurchaseDetailModal";
import {
  PurchaseFormModal,
  type SupplierOption,
} from "../../components/purchases/PurchaseFormModal";

const SUPPLIER_OPTIONS: SupplierOption[] = [
  {
    id: "sup-1",
    businessId: "biz-retail",
    name: "Dhaka Accessories Hub",
    phone: "01715-881122",
  },
  {
    id: "sup-2",
    businessId: "biz-retail",
    name: "Bengal Cable & Power Co.",
    phone: "01819-334455",
  },
  {
    id: "sup-3",
    businessId: "biz-service",
    name: "Prime Parts & Display BD",
    phone: "01911-776655",
  },
];

const INITIAL_PURCHASES: PurchaseBillItem[] = [
  {
    id: "pur-1",
    businessId: "biz-retail",
    billNo: "PUR-309",
    supplierId: "sup-1",
    supplierName: "Dhaka Accessories Hub",
    supplierPhone: "01715-881122",
    date: "20 Dec 2026",
    items: [
      { name: "PD 20W Fast Charger", sku: "CHG-20W", qty: 50, unitCost: 420 },
      { name: "Braided Type-C Cable (1m)", sku: "CBL-TC01", qty: 100, unitCost: 115 },
    ],
    subtotal: 32500,
    discount: 0,
    total: 32500,
    paid: 14000,
    due: 18500,
    status: "PARTIAL",
    note: "Stadium Market challan #44",
  },
  {
    id: "pur-2",
    businessId: "biz-retail",
    billNo: "PUR-304",
    supplierId: "sup-2",
    supplierName: "Bengal Cable & Power Co.",
    supplierPhone: "01819-334455",
    date: "15 Dec 2026",
    items: [
      { name: "10000mAh Power Bank", sku: "PB-10K", qty: 20, unitCost: 950 },
    ],
    subtotal: 19000,
    discount: 0,
    total: 19000,
    paid: 19000,
    due: 0,
    status: "PAID",
  },
  {
    id: "pur-3",
    businessId: "biz-service",
    billNo: "PUR-312",
    supplierId: "sup-3",
    supplierName: "Prime Parts & Display BD",
    supplierPhone: "01911-776655",
    date: "22 Dec 2026",
    items: [
      { name: "iPhone 12 OLED Display", sku: "DSP-IP12", qty: 8, unitCost: 4200 },
      { name: "Redmi Note 11 Battery", sku: "BAT-RN11", qty: 15, unitCost: 680 },
    ],
    subtotal: 43800,
    discount: 0,
    total: 43800,
    paid: 19800,
    due: 24000,
    status: "PARTIAL",
  },
];

type StatusFilter = "ALL" | PurchaseStatus;

export const PurchasesPage: React.FC = () => {
  const { items: businesses, activeBusinessId } = useSelector(
    (s: RootState) => s.business
  );

  const [bills, setBills] = useState<PurchaseBillItem[]>(INITIAL_PURCHASES);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");
  const [formOpen, setFormOpen] = useState(false);
  const [selectedBill, setSelectedBill] = useState<PurchaseBillItem | null>(null);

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

  const workspaceBills = useMemo(
    () =>
      activeBusinessId === "ALL"
        ? bills
        : bills.filter((b) => b.businessId === activeBusinessId),
    [bills, activeBusinessId]
  );

  const filteredBills = useMemo(() => {
    const q = search.trim().toLowerCase();
    return workspaceBills.filter((b) => {
      if (statusFilter !== "ALL" && b.status !== statusFilter) return false;
      if (!q) return true;
      return (
        b.billNo.toLowerCase().includes(q) ||
        b.supplierName.toLowerCase().includes(q) ||
        b.supplierPhone.toLowerCase().includes(q) ||
        b.items.some((i) => i.name.toLowerCase().includes(q))
      );
    });
  }, [workspaceBills, statusFilter, search]);

  const defaultBizId =
    activeBusinessId !== "ALL"
      ? activeBusinessId
      : activeBusinesses[0]?.id ?? "biz-retail";

  const handlePayDue = (bill: PurchaseBillItem) => {
    const raw = window.prompt(
      `Record payment for ${bill.billNo} (Due: ৳${bill.due}):`,
      String(bill.due)
    );
    if (raw === null) return;
    const amount = Number(raw);
    if (!Number.isFinite(amount) || amount <= 0) return;

    setBills((prev) =>
      prev.map((b) => {
        if (b.id !== bill.id) return b;
        const applied = Math.min(b.due, amount);
        const nextPaid = b.paid + applied;
        const nextDue = Math.max(0, b.due - applied);
        const nextStatus: PurchaseStatus =
          nextDue === 0 ? "PAID" : "PARTIAL";
        return { ...b, paid: nextPaid, due: nextDue, status: nextStatus };
      })
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="font-display font-semibold text-lg text-text-primary">
            Purchases
          </h2>
          <p className="text-xs text-text-muted">
            Supplier bills, incoming stock items, and payable settlement per business.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setFormOpen(true)}
          className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-lg bg-brand-primary hover:bg-brand-primary-hover text-white text-sm font-medium"
        >
          <Plus className="h-4 w-4" />
          New Purchase
        </button>
      </div>

      <PurchaseStatsRow bills={workspaceBills} />

      <div className="bg-surface-card border border-border-subtle rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by bill #, supplier, phone, or item..."
            className="w-full h-10 pl-9 pr-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm focus:outline-none focus:border-brand-primary"
          />
        </div>

        <div className="inline-flex rounded-lg border border-border-subtle p-0.5 bg-surface-canvas w-fit">
          {(["ALL", "PAID", "PARTIAL", "DUE"] as StatusFilter[]).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium ${
                statusFilter === tab
                  ? "bg-surface-card text-text-primary shadow-xs"
                  : "text-text-muted"
              }`}
            >
              {tab === "ALL" ? "All" : tab.charAt(0) + tab.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      <PurchasesTable
        bills={filteredBills}
        showBusinessColumn={activeBusinessId === "ALL"}
        businessNameMap={businessNameMap}
        onViewBill={(bill) => setSelectedBill(bill)}
        onPayDue={handlePayDue}
      />

      {formOpen && (
        <PurchaseFormModal
          businesses={activeBusinesses}
          defaultBusinessId={defaultBizId}
          suppliers={SUPPLIER_OPTIONS}
          existingBills={bills}
          onClose={() => setFormOpen(false)}
          onSave={(newBill) => {
            setBills((prev) => [newBill, ...prev]);
            setFormOpen(false);
          }}
        />
      )}

      {selectedBill && (
        <PurchaseDetailModal
          bill={selectedBill}
          businessName={businessNameMap[selectedBill.businessId] ?? selectedBill.businessId}
          onClose={() => setSelectedBill(null)}
        />
      )}
    </div>
  );
};
