import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Search } from "lucide-react";
import { useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import type { BusinessItem } from "../../features/businesses/businessSlice";
import {
  SalesStatsRow,
  type SaleInvoiceItem,
  type SaleStatus,
} from "../../components/sales/SalesStatsRow";
import { SalesTable } from "../../components/sales/SalesTable";
import { SaleDetailModal } from "../../components/sales/SaleDetailModal";

const INITIAL_SALES: SaleInvoiceItem[] = [
  {
    id: "sale-1",
    businessId: "biz-retail",
    invoiceNo: "INV-9041",
    date: "Today, 02:15 PM",
    customerId: "cust-1",
    customerName: "Rahim Mia",
    customerPhone: "01711-000111",
    paymentMethod: "DUE",
    status: "DUE",
    items: [
      {
        productId: "p-3",
        name: "10000mAh Power Bank",
        sku: "PB-10K",
        unit: "pcs",
        qty: 1,
        unitPrice: 1450,
      },
    ],
    subtotal: 1450,
    discount: 0,
    total: 1450,
    paid: 0,
    due: 1450,
    note: "Promise to pay tomorrow",
  },
  {
    id: "sale-2",
    businessId: "biz-retail",
    invoiceNo: "INV-9040",
    date: "Today, 11:40 AM",
    customerId: "walk-in",
    customerName: "Walk-in Customer",
    customerPhone: "",
    paymentMethod: "BKASH",
    status: "PAID",
    items: [
      {
        productId: "p-1",
        name: "PD 20W Fast Charger",
        sku: "CHG-20W",
        unit: "pcs",
        qty: 2,
        unitPrice: 650,
      },
      {
        productId: "p-2",
        name: "Braided Type-C Cable (1m)",
        sku: "CBL-TC01",
        unit: "pcs",
        qty: 1,
        unitPrice: 220,
      },
    ],
    subtotal: 1520,
    discount: 20,
    total: 1500,
    paid: 1500,
    due: 0,
  },
  {
    id: "sale-3",
    businessId: "biz-service",
    invoiceNo: "INV-9038",
    date: "Yesterday",
    customerId: "cust-3",
    customerName: "Sajib Hasan",
    customerPhone: "01915-444555",
    paymentMethod: "CASH",
    status: "PARTIAL",
    items: [
      {
        productId: "p-5",
        name: "iPhone 12 OLED Display",
        sku: "DSP-IP12",
        unit: "pcs",
        qty: 1,
        unitPrice: 6500,
      },
    ],
    subtotal: 6500,
    discount: 300,
    total: 6200,
    paid: 3000,
    due: 3200,
  },
];

type StatusFilter = "ALL" | SaleStatus;

export const SalesPage: React.FC = () => {
  const { items: businesses, activeBusinessId } = useSelector(
    (s: RootState) => s.business
  );

  const [sales, setSales] = useState<SaleInvoiceItem[]>(INITIAL_SALES);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");
  const [selectedSale, setSelectedSale] = useState<SaleInvoiceItem | null>(null);

  const businessNameMap = useMemo(() => {
    const map: Record<string, string> = {};
    businesses.forEach((b: BusinessItem) => {
      map[b.id] = b.name;
    });
    return map;
  }, [businesses]);

  const workspaceSales = useMemo(
    () =>
      activeBusinessId === "ALL"
        ? sales
        : sales.filter((s) => s.businessId === activeBusinessId),
    [sales, activeBusinessId]
  );

  const filteredSales = useMemo(() => {
    const q = search.trim().toLowerCase();
    return workspaceSales.filter((s) => {
      if (statusFilter !== "ALL" && s.status !== statusFilter) return false;
      if (!q) return true;
      return (
        s.invoiceNo.toLowerCase().includes(q) ||
        s.customerName.toLowerCase().includes(q) ||
        s.customerPhone.toLowerCase().includes(q) ||
        s.paymentMethod.toLowerCase().includes(q)
      );
    });
  }, [workspaceSales, statusFilter, search]);

  const handleCollectDue = (sale: SaleInvoiceItem) => {
    const raw = window.prompt(
      `Collect due for ${sale.invoiceNo} (${sale.customerName}) — Remaining due: ৳${sale.due}:`,
      String(sale.due)
    );
    if (raw === null) return;
    const amount = Number(raw);
    if (!Number.isFinite(amount) || amount <= 0) return;

    setSales((prev) =>
      prev.map((row) => {
        if (row.id !== sale.id) return row;
        const collected = Math.min(row.due, amount);
        const nextDue = Math.max(0, row.due - collected);
        const nextPaid = row.paid + collected;
        const nextStatus: SaleStatus =
          nextDue === 0 ? "PAID" : "PARTIAL";

        const updated: SaleInvoiceItem = {
          ...row,
          paid: nextPaid,
          due: nextDue,
          status: nextStatus,
        };
        if (selectedSale?.id === row.id) {
          setSelectedSale(updated);
        }
        return updated;
      })
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="font-display font-semibold text-lg text-text-primary">
            Sales Ledger
          </h2>
          <p className="text-xs text-text-muted">
            POS invoices, payment methods, receipts, and customer due collections.
          </p>
        </div>

        <Link
          to="/pos"
          className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-lg bg-brand-primary hover:bg-brand-primary-hover text-white text-sm font-medium"
        >
          <Plus className="h-4 w-4" />
          New POS Sale
        </Link>
      </div>

      <SalesStatsRow sales={workspaceSales} />

      <div className="bg-surface-card border border-border-subtle rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search invoice #, customer, phone, or method..."
            className="w-full h-10 pl-9 pr-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm focus:outline-none focus:border-brand-primary"
          />
        </div>

        <div className="inline-flex rounded-lg border border-border-subtle p-0.5 bg-surface-canvas w-fit">
          {(
            [
              { id: "ALL", label: "All" },
              { id: "PAID", label: "Paid" },
              { id: "PARTIAL", label: "Partial" },
              { id: "DUE", label: "Due" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium ${
                statusFilter === tab.id
                  ? "bg-surface-card text-text-primary shadow-xs"
                  : "text-text-muted"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <SalesTable
        sales={filteredSales}
        showBusinessColumn={activeBusinessId === "ALL"}
        businessNameMap={businessNameMap}
        onViewSale={(sale) => setSelectedSale(sale)}
        onCollectDue={handleCollectDue}
      />

      {selectedSale && (
        <SaleDetailModal
          sale={selectedSale}
          businessName={
            businessNameMap[selectedSale.businessId] ?? selectedSale.businessId
          }
          onClose={() => setSelectedSale(null)}
        />
      )}
    </div>
  );
};
