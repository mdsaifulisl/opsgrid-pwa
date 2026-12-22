import React, { useMemo, useState } from "react";
import { Download, FileSpreadsheet, Printer } from "lucide-react";
import { useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import type { BusinessItem } from "../../features/businesses/businessSlice";
import {
  ReportsStatsRow,
  scaleByPeriod,
  type BusinessReportRow,
  type ReportPeriod,
} from "../../components/reports/ReportsStatsRow";
import { ReportsBreakdownBars } from "../../components/reports/ReportsBreakdownBars";
import { ReportsBusinessTable } from "../../components/reports/ReportsBusinessTable";

const BASE_METRICS: Record<
  string,
  Omit<BusinessReportRow, "businessId" | "businessName" | "code">
> = {
  "biz-retail": {
    posSales: 94500,
    serviceRevenue: 4200,
    cogs: 54000,
    operatingExpenses: 21500,
    collectedCash: 88000,
    receivableDue: 6150,
    payableDue: 18500,
    ticketCount: 6,
    invoiceCount: 48,
  },
  "biz-service": {
    posSales: 18500,
    serviceRevenue: 68200,
    cogs: 31000,
    operatingExpenses: 19800,
    collectedCash: 74000,
    receivableDue: 7500,
    payableDue: 24000,
    ticketCount: 29,
    invoiceCount: 14,
  },
};

export const ReportsPage: React.FC = () => {
  const { items: businesses, activeBusinessId } = useSelector(
    (s: RootState) => s.business
  );

  const [period, setPeriod] = useState<ReportPeriod>("MONTHLY");

  const activeBusinesses = useMemo(
    () => businesses.filter((b: BusinessItem) => !b.isArchived),
    [businesses]
  );

  const reportRows: BusinessReportRow[] = useMemo(() => {
    const targetBusinesses =
      activeBusinessId === "ALL"
        ? activeBusinesses
        : activeBusinesses.filter((b) => b.id === activeBusinessId);

    return targetBusinesses.map((b) => {
      const m = BASE_METRICS[b.id] ?? {
        posSales: 0,
        serviceRevenue: 0,
        cogs: 0,
        operatingExpenses: 0,
        collectedCash: 0,
        receivableDue: 0,
        payableDue: 0,
        ticketCount: 0,
        invoiceCount: 0,
      };
      return {
        businessId: b.id,
        businessName: b.name,
        code: b.code,
        ...m,
      };
    });
  }, [activeBusinesses, activeBusinessId]);

  const handleExportCsv = () => {
    const headers = [
      "Business",
      "Code",
      "Period",
      "POS Sales",
      "Service Revenue",
      "COGS + Expenses",
      "Net Profit",
      "Receivable Due",
      "Payable Due",
    ];
    const lines = reportRows.map((r) => {
      const pos = scaleByPeriod(r.posSales, period);
      const srv = scaleByPeriod(r.serviceRevenue, period);
      const cost = scaleByPeriod(r.cogs + r.operatingExpenses, period);
      const net = pos + srv - cost;
      const recv = scaleByPeriod(r.receivableDue, period);
      const pay = scaleByPeriod(r.payableDue, period);
      return [
        `"${r.businessName}"`,
        r.code,
        period,
        pos,
        srv,
        cost,
        net,
        recv,
        pay,
      ].join(",");
    });

    const csv = [headers.join(","), ...lines].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `report-${period.toLowerCase()}-${activeBusinessId.toLowerCase()}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleExportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      period,
      workspace: activeBusinessId,
      rows: reportRows.map((r) => ({
        businessId: r.businessId,
        businessName: r.businessName,
        code: r.code,
        posSales: scaleByPeriod(r.posSales, period),
        serviceRevenue: scaleByPeriod(r.serviceRevenue, period),
        cogsAndExpenses: scaleByPeriod(r.cogs + r.operatingExpenses, period),
        receivableDue: scaleByPeriod(r.receivableDue, period),
        payableDue: scaleByPeriod(r.payableDue, period),
      })),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `backup-${period.toLowerCase()}-${activeBusinessId.toLowerCase()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div>
          <h2 className="font-display font-semibold text-lg text-text-primary">
            Reports & Backup
          </h2>
          <p className="text-xs text-text-muted">
            {activeBusinessId === "ALL"
              ? "Combined performance across all active businesses."
              : "Workspace-isolated profit, expense, and due summary."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-border-subtle p-0.5 bg-surface-canvas">
            {(
              [
                { id: "WEEKLY", label: "Weekly" },
                { id: "MONTHLY", label: "Monthly" },
                { id: "YEARLY", label: "Yearly" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setPeriod(tab.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium ${
                  period === tab.id
                    ? "bg-surface-card text-text-primary shadow-xs"
                    : "text-text-muted"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-border-subtle bg-surface-card hover:bg-surface-muted text-xs font-medium text-text-primary"
          >
            <FileSpreadsheet className="h-3.5 w-3.5" />
            CSV
          </button>

          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-brand-primary hover:bg-brand-primary-hover text-xs font-medium text-white"
          >
            <Download className="h-3.5 w-3.5" />
            JSON Backup
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-border-subtle bg-surface-card hover:bg-surface-muted text-xs font-medium text-text-secondary"
          >
            <Printer className="h-3.5 w-3.5" />
            Print
          </button>
        </div>
      </div>

      <ReportsStatsRow rows={reportRows} period={period} />

      <ReportsBreakdownBars rows={reportRows} period={period} />

      <ReportsBusinessTable rows={reportRows} period={period} />
    </div>
  );
};
