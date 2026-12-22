import React, { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import { useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import type { BusinessItem } from "../../features/businesses/businessSlice";
import {
  SupplierStatsRow,
  type SupplierItem,
} from "../../components/suppliers/SupplierStatsRow";
import { SuppliersTable } from "../../components/suppliers/SuppliersTable";
import {
  SupplierFormModal,
  type SupplierFormData,
} from "../../components/suppliers/SupplierFormModal";
import {
  SupplierHistoryModal,
  type SupplierPurchaseBill,
} from "../../components/suppliers/SupplierHistoryModal";

const INITIAL_SUPPLIERS: SupplierItem[] = [
  {
    id: "sup-1",
    businessId: "biz-retail",
    name: "Dhaka Accessories Hub",
    contactPerson: "Tanvir Ahmed",
    phone: "01715-881122",
    email: "sales@dhakaaccessories.example",
    address: "Stadium Market, Gulistan, Dhaka",
    totalPurchased: 142000,
    totalPayable: 18500,
    ordersCount: 11,
    lastOrder: "2d ago",
    isActive: true,
  },
  {
    id: "sup-2",
    businessId: "biz-retail",
    name: "Bengal Cable & Power Co.",
    contactPerson: "Mahmudul Hasan",
    phone: "01819-334455",
    address: "Nawabpur Road, Dhaka",
    totalPurchased: 68500,
    totalPayable: 0,
    ordersCount: 6,
    lastOrder: "1w ago",
    isActive: true,
  },
  {
    id: "sup-3",
    businessId: "biz-service",
    name: "Prime Parts & Display BD",
    contactPerson: "Rashedul Karim",
    phone: "01911-776655",
    email: "orders@primeparts.example",
    address: "Motalib Plaza, Hatirpool, Dhaka",
    totalPurchased: 194000,
    totalPayable: 24000,
    ordersCount: 14,
    lastOrder: "Today",
    isActive: true,
  },
];

// Read-only mock history for quick inspection from SuppliersTable (canonical bills live on /purchases)
const MOCK_SUPPLIER_BILLS: SupplierPurchaseBill[] = [
  {
    id: "sb-1",
    supplierId: "sup-1",
    date: "20 Dec 2026",
    billNo: "PUR-309",
    items: ["PD 20W Fast Charger (50 pcs)", "Braided Type-C Cable (100 pcs)"],
    total: 32500,
    paid: 14000,
    due: 18500,
  },
  {
    id: "sb-2",
    supplierId: "sup-2",
    date: "15 Dec 2026",
    billNo: "PUR-304",
    items: ["10000mAh Power Bank (20 pcs)"],
    total: 19000,
    paid: 19000,
    due: 0,
  },
  {
    id: "sb-3",
    supplierId: "sup-3",
    date: "22 Dec 2026",
    billNo: "PUR-312",
    items: ["iPhone 12 OLED Display (8 pcs)", "Redmi Note 11 Battery (15 pcs)"],
    total: 43800,
    paid: 19800,
    due: 24000,
  },
];

type PayableFilter = "ALL" | "PAYABLE" | "SETTLED";

export const SuppliersPage: React.FC = () => {
  const { items: businesses, activeBusinessId } = useSelector(
    (s: RootState) => s.business
  );

  const [suppliers, setSuppliers] = useState<SupplierItem[]>(INITIAL_SUPPLIERS);
  const [search, setSearch] = useState("");
  const [payableFilter, setPayableFilter] = useState<PayableFilter>("ALL");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState<SupplierItem | null>(null);
  const [historySupplier, setHistorySupplier] = useState<SupplierItem | null>(null);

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

  const workspaceSuppliers = useMemo(
    () =>
      activeBusinessId === "ALL"
        ? suppliers
        : suppliers.filter((s) => s.businessId === activeBusinessId),
    [suppliers, activeBusinessId]
  );

  const filteredSuppliers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return workspaceSuppliers.filter((s) => {
      if (payableFilter === "PAYABLE" && s.totalPayable <= 0) return false;
      if (payableFilter === "SETTLED" && s.totalPayable > 0) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.phone.toLowerCase().includes(q) ||
        (s.contactPerson ?? "").toLowerCase().includes(q) ||
        (s.address ?? "").toLowerCase().includes(q)
      );
    });
  }, [workspaceSuppliers, payableFilter, search]);

  const defaultBizId =
    activeBusinessId !== "ALL"
      ? activeBusinessId
      : activeBusinesses[0]?.id ?? "biz-retail";

  const handleSaveSupplier = (data: SupplierFormData) => {
    if (data.id) {
      setSuppliers((prev) =>
        prev.map((s) =>
          s.id === data.id
            ? {
                ...s,
                businessId: data.businessId,
                name: data.name,
                contactPerson: data.contactPerson,
                phone: data.phone,
                email: data.email,
                address: data.address,
                totalPayable: data.openingPayable,
                isActive: data.isActive,
              }
            : s
        )
      );
    } else {
      const next: SupplierItem = {
        id: `sup-${Date.now()}`,
        businessId: data.businessId,
        name: data.name,
        contactPerson: data.contactPerson,
        phone: data.phone,
        email: data.email,
        address: data.address,
        totalPurchased: 0,
        totalPayable: data.openingPayable,
        ordersCount: 0,
        lastOrder: "New",
        isActive: data.isActive,
      };
      setSuppliers((prev) => [next, ...prev]);
    }

    setModalOpen(false);
    setEditingSupplier(null);
  };

  const handleSettleDue = (supplier: SupplierItem) => {
    const raw = window.prompt(
      `Settle payable due for ${supplier.name} (Current due: ৳${supplier.totalPayable}):`,
      String(supplier.totalPayable)
    );
    if (raw === null) return;
    const paid = Number(raw);
    if (!Number.isFinite(paid) || paid <= 0) return;

    setSuppliers((prev) =>
      prev.map((s) =>
        s.id === supplier.id
          ? { ...s, totalPayable: Math.max(0, s.totalPayable - paid) }
          : s
      )
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="font-display font-semibold text-lg text-text-primary">
            Suppliers
          </h2>
          <p className="text-xs text-text-muted">
            Vendor directory and payable balances. Record bills and items in Purchases.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingSupplier(null);
            setModalOpen(true);
          }}
          className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-lg bg-brand-primary hover:bg-brand-primary-hover text-white text-sm font-medium"
        >
          <Plus className="h-4 w-4" />
          New Supplier
        </button>
      </div>

      <SupplierStatsRow suppliers={workspaceSuppliers} />

      <div className="bg-surface-card border border-border-subtle rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by vendor, contact person, phone, or address..."
            className="w-full h-10 pl-9 pr-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm focus:outline-none focus:border-brand-primary"
          />
        </div>

        <div className="inline-flex rounded-lg border border-border-subtle p-0.5 bg-surface-canvas w-fit">
          {(
            [
              { id: "ALL", label: "All" },
              { id: "PAYABLE", label: "Payable" },
              { id: "SETTLED", label: "Settled" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setPayableFilter(tab.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium ${
                payableFilter === tab.id
                  ? "bg-surface-card text-text-primary shadow-xs"
                  : "text-text-muted"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <SuppliersTable
        suppliers={filteredSuppliers}
        showBusinessColumn={activeBusinessId === "ALL"}
        businessNameMap={businessNameMap}
        onViewHistory={(sup) => setHistorySupplier(sup)}
        onSettleDue={handleSettleDue}
        onEdit={(sup) => {
          setEditingSupplier(sup);
          setModalOpen(true);
        }}
      />

      {modalOpen && (
        <SupplierFormModal
          businesses={activeBusinesses}
          defaultBusinessId={defaultBizId}
          editingSupplier={editingSupplier}
          onClose={() => {
            setModalOpen(false);
            setEditingSupplier(null);
          }}
          onSave={handleSaveSupplier}
        />
      )}

      {historySupplier && (
        <SupplierHistoryModal
          supplier={historySupplier}
          bills={MOCK_SUPPLIER_BILLS.filter(
            (b) => b.supplierId === historySupplier.id
          )}
          onClose={() => setHistorySupplier(null)}
        />
      )}
    </div>
  );
};
