import React, { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import { useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import type { BusinessItem } from "../../features/businesses/businessSlice";
import {
  ServiceStatsRow,
  type ServiceStatus,
  type ServiceTicketItem,
} from "../../components/services/ServiceStatsRow";
import { ServicesTable } from "../../components/services/ServicesTable";
import { ServiceTicketModal } from "../../components/services/ServiceTicketModal";
import { ServiceDetailModal } from "../../components/services/ServiceDetailModal";

const INITIAL_TICKETS: ServiceTicketItem[] = [
  {
    id: "srv-1",
    businessId: "biz-service",
    ticketNo: "SRV-1042",
    date: "Today, 01:20 PM",
    customerId: "cust-3",
    customerName: "Sajib Hasan",
    customerPhone: "01915-444555",
    device: "iPhone 12",
    issue: "OLED display cracked",
    status: "IN_PROGRESS",
    parts: [
      { name: "iPhone 12 OLED Display", sku: "DSP-IP12", qty: 1, cost: 6500 },
    ],
    serviceCharge: 800,
    total: 7300,
    paid: 3000,
    due: 4300,
    technician: "Nayeem",
    note: "TrueTone transfer requested",
  },
  {
    id: "srv-2",
    businessId: "biz-service",
    ticketNo: "SRV-1039",
    date: "Yesterday",
    customerId: "cust-1",
    customerName: "Rahim Mia",
    customerPhone: "01711-000111",
    device: "Redmi Note 11",
    issue: "Battery swelling",
    status: "READY",
    parts: [
      { name: "Redmi Note 11 Battery", sku: "BAT-RN11", qty: 1, cost: 1200 },
    ],
    serviceCharge: 400,
    total: 1600,
    paid: 1600,
    due: 0,
    technician: "Tanvir",
  },
  {
    id: "srv-3",
    businessId: "biz-retail",
    ticketNo: "SRV-1035",
    date: "20 Dec 2026",
    customerId: "cust-2",
    customerName: "Karim Uddin",
    customerPhone: "01812-222333",
    device: "Type-C Port Adapter",
    issue: "Loose charging pin",
    status: "DELIVERED",
    parts: [],
    serviceCharge: 250,
    total: 250,
    paid: 250,
    due: 0,
  },
];

type StatusFilter = "ALL" | ServiceStatus;

export const ServicesPage: React.FC = () => {
  const { items: businesses, activeBusinessId } = useSelector(
    (s: RootState) => s.business
  );

  const [tickets, setTickets] = useState<ServiceTicketItem[]>(INITIAL_TICKETS);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");
  const [createOpen, setCreateOpen] = useState(false);
  const [selectedTicket, setSelectedTicket] =
    useState<ServiceTicketItem | null>(null);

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

  const workspaceTickets = useMemo(
    () =>
      activeBusinessId === "ALL"
        ? tickets
        : tickets.filter((t) => t.businessId === activeBusinessId),
    [tickets, activeBusinessId]
  );

  const filteredTickets = useMemo(() => {
    const q = search.trim().toLowerCase();
    return workspaceTickets.filter((t) => {
      if (statusFilter !== "ALL" && t.status !== statusFilter) return false;
      if (!q) return true;
      return (
        t.ticketNo.toLowerCase().includes(q) ||
        t.device.toLowerCase().includes(q) ||
        t.issue.toLowerCase().includes(q) ||
        t.customerName.toLowerCase().includes(q) ||
        t.customerPhone.toLowerCase().includes(q)
      );
    });
  }, [workspaceTickets, statusFilter, search]);

  const defaultBizId =
    activeBusinessId !== "ALL"
      ? activeBusinessId
      : activeBusinesses.find((b) => b.id === "biz-service")?.id ??
        activeBusinesses[0]?.id ??
        "biz-service";

  const handleChangeStatus = (ticketId: string, nextStatus: ServiceStatus) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === ticketId ? { ...t, status: nextStatus } : t))
    );
  };

  const handleCollectDue = (ticket: ServiceTicketItem) => {
    const raw = window.prompt(
      `Collect due for ${ticket.ticketNo} (${ticket.customerName}) — Remaining due: ৳${ticket.due}:`,
      String(ticket.due)
    );
    if (raw === null) return;
    const amount = Number(raw);
    if (!Number.isFinite(amount) || amount <= 0) return;

    setTickets((prev) =>
      prev.map((row) => {
        if (row.id !== ticket.id) return row;
        const collected = Math.min(row.due, amount);
        const nextDue = Math.max(0, row.due - collected);
        const nextPaid = row.paid + collected;
        const updated: ServiceTicketItem = {
          ...row,
          paid: nextPaid,
          due: nextDue,
        };
        if (selectedTicket?.id === row.id) {
          setSelectedTicket(updated);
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
            Service Tickets
          </h2>
          <p className="text-xs text-text-muted">
            Repair intake, replacement parts, technician status, and service dues.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setCreateOpen(true)}
          className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-lg bg-brand-primary hover:bg-brand-primary-hover text-white text-sm font-medium"
        >
          <Plus className="h-4 w-4" />
          New Ticket
        </button>
      </div>

      <ServiceStatsRow tickets={workspaceTickets} />

      <div className="bg-surface-card border border-border-subtle rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search ticket #, device, issue, customer, or phone..."
            className="w-full h-10 pl-9 pr-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm focus:outline-none focus:border-brand-primary"
          />
        </div>

        <div className="inline-flex rounded-lg border border-border-subtle p-0.5 bg-surface-canvas w-fit overflow-x-auto max-w-full">
          {(
            [
              { id: "ALL", label: "All" },
              { id: "PENDING", label: "Pending" },
              { id: "IN_PROGRESS", label: "In Progress" },
              { id: "READY", label: "Ready" },
              { id: "DELIVERED", label: "Delivered" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap ${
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

      <ServicesTable
        tickets={filteredTickets}
        showBusinessColumn={activeBusinessId === "ALL"}
        businessNameMap={businessNameMap}
        onViewTicket={(t) => setSelectedTicket(t)}
        onCollectDue={handleCollectDue}
        onChangeStatus={handleChangeStatus}
      />

      {createOpen && (
        <ServiceTicketModal
          businesses={activeBusinesses}
          defaultBusinessId={defaultBizId}
          onClose={() => setCreateOpen(false)}
          onSave={(newTicket) => {
            setTickets((prev) => [newTicket, ...prev]);
            setCreateOpen(false);
          }}
        />
      )}

      {selectedTicket && (
        <ServiceDetailModal
          ticket={selectedTicket}
          businessName={
            businessNameMap[selectedTicket.businessId] ??
            selectedTicket.businessId
          }
          onClose={() => setSelectedTicket(null)}
        />
      )}
    </div>
  );
};
