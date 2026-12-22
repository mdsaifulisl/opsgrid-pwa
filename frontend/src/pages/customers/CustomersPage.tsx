import React, { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import { useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import type { BusinessItem } from "../../features/businesses/businessSlice";
import {
  CustomerStatsRow,
  type CustomerItem,
} from "../../components/customers/CustomerStatsRow";
import { CustomersTable } from "../../components/customers/CustomersTable";
import { CustomerFormModal } from "../../components/customers/CustomerFormModal";
import {
  CustomerHistoryModal,
  type CustomerPurchaseRecord,
} from "../../components/customers/CustomerHistoryModal";

const INITIAL_CUSTOMERS: CustomerItem[] = [
  {
    id: "cust-1",
    businessId: "biz-service",
    name: "Rahim Mia",
    phone: "01711-000111",
    email: "rahim@example.com",
    address: "Khilgaon, Dhaka",
    totalSpent: 12400,
    totalDue: 1500,
    visits: 4,
    lastVisit: "Today",
    isActive: true,
  },
  {
    id: "cust-2",
    businessId: "biz-service",
    name: "Karim Uddin",
    phone: "01812-222333",
    address: "Bashabo, Dhaka",
    totalSpent: 6800,
    totalDue: 0,
    visits: 3,
    lastVisit: "2d ago",
    isActive: true,
  },
  {
    id: "cust-3",
    businessId: "biz-retail",
    name: "Sajib Hasan",
    phone: "01915-444555",
    email: "sajib@example.com",
    address: "Rampura, Dhaka",
    totalSpent: 28500,
    totalDue: 3200,
    visits: 9,
    lastVisit: "1d ago",
    isActive: true,
  },
  {
    id: "cust-4",
    businessId: "biz-retail",
    name: "Nusrat Jahan",
    phone: "01610-666777",
    address: "Malibagh, Dhaka",
    totalSpent: 9400,
    totalDue: 0,
    visits: 5,
    lastVisit: "5d ago",
    isActive: true,
  },
];

const MOCK_PURCHASE_HISTORY: CustomerPurchaseRecord[] = [
  {
    id: "ph-1",
    customerId: "cust-1",
    date: "22 Dec 2026",
    invoiceNo: "SRV-1042",
    type: "SERVICE",
    items: ["iPhone X OLED Display Replacement", "Tempered Glass Guard"],
    total: 4500,
    paid: 3000,
    due: 1500,
  },
  {
    id: "ph-2",
    customerId: "cust-1",
    date: "14 Dec 2026",
    invoiceNo: "INV-8790",
    type: "SALE",
    items: ["PD 20W Fast Charger (1x)", "Type-C Cable 1m (2x)"],
    total: 1090,
    paid: 1090,
    due: 0,
  },
  {
    id: "ph-3",
    customerId: "cust-2",
    date: "20 Dec 2026",
    invoiceNo: "SRV-1038",
    type: "SERVICE",
    items: ["Redmi Note 11 Battery Replacement"],
    total: 1200,
    paid: 1200,
    due: 0,
  },
  {
    id: "ph-4",
    customerId: "cust-3",
    date: "21 Dec 2026",
    invoiceNo: "INV-8821",
    type: "SALE",
    items: ["10000mAh Power Bank (2x)", "PD 20W Fast Charger (3x)"],
    total: 4850,
    paid: 1650,
    due: 3200,
  },
  {
    id: "ph-5",
    customerId: "cust-4",
    date: "17 Dec 2026",
    invoiceNo: "INV-8755",
    type: "SALE",
    items: ["Braided Type-C Cable (3x)"],
    total: 660,
    paid: 660,
    due: 0,
  },
];

type DueFilter = "ALL" | "DUE" | "CLEARED";

export const CustomersPage: React.FC = () => {
  const { items: businesses, activeBusinessId } = useSelector(
    (s: RootState) => s.business
  );

  const [customers, setCustomers] = useState<CustomerItem[]>(INITIAL_CUSTOMERS);
  const [search, setSearch] = useState("");
  const [dueFilter, setDueFilter] = useState<DueFilter>("ALL");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<CustomerItem | null>(null);
  const [historyCustomer, setHistoryCustomer] = useState<CustomerItem | null>(null);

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

  const workspaceCustomers = useMemo(
    () =>
      activeBusinessId === "ALL"
        ? customers
        : customers.filter((c) => c.businessId === activeBusinessId),
    [customers, activeBusinessId]
  );

  const filteredCustomers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return workspaceCustomers.filter((c) => {
      if (dueFilter === "DUE" && c.totalDue <= 0) return false;
      if (dueFilter === "CLEARED" && c.totalDue > 0) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q) ||
        (c.email ?? "").toLowerCase().includes(q) ||
        (c.address ?? "").toLowerCase().includes(q)
      );
    });
  }, [workspaceCustomers, dueFilter, search]);

  const defaultBizId =
    activeBusinessId !== "ALL"
      ? activeBusinessId
      : activeBusinesses[0]?.id ?? "biz-retail";

  const handleSaveCustomer = (data: {
    id?: string;
    businessId: string;
    name: string;
    phone: string;
    email?: string;
    address?: string;
    totalDue: number;
    isActive: boolean;
  }) => {
    if (data.id) {
      setCustomers((prev) =>
        prev.map((c) => (c.id === data.id ? { ...c, ...data } : c))
      );
    } else {
      const next: CustomerItem = {
        id: `cust-${Date.now()}`,
        businessId: data.businessId,
        name: data.name,
        phone: data.phone,
        email: data.email,
        address: data.address,
        totalSpent: 0,
        totalDue: data.totalDue,
        visits: 0,
        lastVisit: "New",
        isActive: data.isActive,
      };
      setCustomers((prev) => [next, ...prev]);
    }
    setModalOpen(false);
    setEditingCustomer(null);
  };

  const handleCollectDue = (customer: CustomerItem) => {
    const raw = window.prompt(
      `Collect due from ${customer.name} (Current due: ৳${customer.totalDue}):`,
      String(customer.totalDue)
    );
    if (raw === null) return;
    const paid = Number(raw);
    if (!Number.isFinite(paid) || paid <= 0) return;

    setCustomers((prev) =>
      prev.map((c) =>
        c.id === customer.id
          ? {
              ...c,
              totalDue: Math.max(0, c.totalDue - paid),
              totalSpent: c.totalSpent + Math.min(c.totalDue, paid),
            }
          : c
      )
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="font-display font-semibold text-lg text-text-primary">
            Customers
          </h2>
          <p className="text-xs text-text-muted">
            Manage customer profiles, visit history, and due balances per business.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingCustomer(null);
            setModalOpen(true);
          }}
          className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-lg bg-brand-primary hover:bg-brand-primary-hover text-white text-sm font-medium"
        >
          <Plus className="h-4 w-4" />
          New Customer
        </button>
      </div>

      <CustomerStatsRow customers={workspaceCustomers} />

      <div className="bg-surface-card border border-border-subtle rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, phone, email, or address..."
            className="w-full h-10 pl-9 pr-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm focus:outline-none focus:border-brand-primary"
          />
        </div>

        <div className="inline-flex rounded-lg border border-border-subtle p-0.5 bg-surface-canvas w-fit">
          {(
            [
              { id: "ALL", label: "All" },
              { id: "DUE", label: "Has Due" },
              { id: "CLEARED", label: "Cleared" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setDueFilter(tab.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium ${
                dueFilter === tab.id
                  ? "bg-surface-card text-text-primary shadow-xs"
                  : "text-text-muted"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <CustomersTable
        customers={filteredCustomers}
        showBusinessColumn={activeBusinessId === "ALL"}
        businessNameMap={businessNameMap}
        onViewHistory={(cust) => setHistoryCustomer(cust)}
        onCollectDue={handleCollectDue}
        onEdit={(cust) => {
          setEditingCustomer(cust);
          setModalOpen(true);
        }}
      />

      {modalOpen && (
        <CustomerFormModal
          businesses={activeBusinesses}
          defaultBusinessId={defaultBizId}
          editingCustomer={editingCustomer}
          onClose={() => {
            setModalOpen(false);
            setEditingCustomer(null);
          }}
          onSave={handleSaveCustomer}
        />
      )}

      {historyCustomer && (
        <CustomerHistoryModal
          customer={historyCustomer}
          history={MOCK_PURCHASE_HISTORY.filter(
            (h) => h.customerId === historyCustomer.id
          )}
          onClose={() => setHistoryCustomer(null)}
        />
      )}
    </div>
  );
};
