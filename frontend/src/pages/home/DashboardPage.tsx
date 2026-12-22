import React, { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import {
  setActiveBusiness,
  type BusinessItem,
} from "../../features/businesses/businessSlice";
import {
  LOW_STOCK_ITEMS,
  RECENT_ACTIVITIES,
  getDashboardMetrics,
  type DashboardPeriod,
} from "../../components/dashboard/dashboardMetrics";
import { DashboardToolbar } from "../../components/dashboard/DashboardToolbar";
import { KpiCardsGrid } from "../../components/dashboard/KpiCardsGrid";
import { PerformanceChart } from "../../components/dashboard/PerformanceChart";
import { LowStockAlertCard } from "../../components/dashboard/LowStockAlertCard";
import { RecentActivityCard } from "../../components/dashboard/RecentActivityCard";

export const DashboardPage: React.FC = () => {
  const dispatch = useDispatch();
  const { items: businesses, activeBusinessId } = useSelector(
    (s: RootState) => s.business
  );
  const [period, setPeriod] = useState<DashboardPeriod>("7D");

  const activeBusinesses = useMemo(
    () => businesses.filter((b: BusinessItem) => !b.isArchived),
    [businesses]
  );

  const activeBusinessIds = useMemo(
    () => new Set(activeBusinesses.map((b: BusinessItem) => b.id)),
    [activeBusinesses]
  );

  const metrics = useMemo(
    () => getDashboardMetrics(activeBusinessId, activeBusinesses, period),
    [activeBusinessId, activeBusinesses, period]
  );

  const lowStock = useMemo(
    () =>
      LOW_STOCK_ITEMS.filter((item) =>
        activeBusinessId === "ALL"
          ? activeBusinessIds.has(item.businessId)
          : item.businessId === activeBusinessId
      ),
    [activeBusinessId, activeBusinessIds]
  );

  const activities = useMemo(
    () =>
      RECENT_ACTIVITIES.filter((act) =>
        activeBusinessId === "ALL"
          ? activeBusinessIds.has(act.businessId)
          : act.businessId === activeBusinessId
      ),
    [activeBusinessId, activeBusinessIds]
  );

  return (
    <div className="space-y-6">
      <DashboardToolbar
        businesses={activeBusinesses}
        activeBusinessId={activeBusinessId}
        period={period}
        onSelectBusiness={(id) => dispatch(setActiveBusiness(id))}
        onChangePeriod={setPeriod}
      />

      <KpiCardsGrid metrics={metrics} />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <PerformanceChart period={period} series={metrics.series[period]} />
        <LowStockAlertCard items={lowStock} />
      </div>

      <RecentActivityCard activities={activities} />
    </div>
  );
};
