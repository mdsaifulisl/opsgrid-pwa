import type { BusinessItem } from "../../features/businesses/businessSlice";

export type DashboardPeriod = "7D" | "30D" | "12M";

export interface SeriesPoint {
  label: string;
  sales: number;
  purchase: number;
  service: number;
}

export interface DashboardMetricsData {
  sales: number;
  purchase: number;
  serviceIncome: number;
  stockValue: number;
  due: number;
  series: Record<DashboardPeriod, SeriesPoint[]>;
}

export interface LowStockItem {
  id: string;
  businessId: string;
  name: string;
  sku: string;
  stock: number;
  reorder: number;
}

export interface ActivityItem {
  id: string;
  businessId: string;
  title: string;
  meta: string;
  status: "Paid" | "Partial" | "Pending";
  time: string;
}

const DEFAULT_SERIES: Record<DashboardPeriod, SeriesPoint[]> = {
  "7D": [
    { label: "Mon", sales: 0, purchase: 0, service: 0 },
    { label: "Tue", sales: 0, purchase: 0, service: 0 },
    { label: "Wed", sales: 0, purchase: 0, service: 0 },
    { label: "Thu", sales: 0, purchase: 0, service: 0 },
    { label: "Fri", sales: 0, purchase: 0, service: 0 },
    { label: "Sat", sales: 0, purchase: 0, service: 0 },
    { label: "Sun", sales: 0, purchase: 0, service: 0 },
  ],
  "30D": [
    { label: "W1", sales: 0, purchase: 0, service: 0 },
    { label: "W2", sales: 0, purchase: 0, service: 0 },
    { label: "W3", sales: 0, purchase: 0, service: 0 },
    { label: "W4", sales: 0, purchase: 0, service: 0 },
  ],
  "12M": [
    { label: "Q1", sales: 0, purchase: 0, service: 0 },
    { label: "Q2", sales: 0, purchase: 0, service: 0 },
    { label: "Q3", sales: 0, purchase: 0, service: 0 },
    { label: "Q4", sales: 0, purchase: 0, service: 0 },
  ],
};

const MOCK_METRICS: Record<string, DashboardMetricsData> = {
  "biz-service": {
    sales: 18500,
    purchase: 9200,
    serviceIncome: 34600,
    stockValue: 112400,
    due: 7800,
    series: {
      "7D": [
        { label: "Mon", sales: 2400, purchase: 1200, service: 4800 },
        { label: "Tue", sales: 3100, purchase: 1900, service: 5200 },
        { label: "Wed", sales: 2100, purchase: 800, service: 4100 },
        { label: "Thu", sales: 3600, purchase: 2200, service: 6100 },
        { label: "Fri", sales: 2900, purchase: 1100, service: 5400 },
        { label: "Sat", sales: 4400, purchase: 2000, service: 8900 },
        { label: "Sun", sales: 3000, purchase: 1400, service: 6200 },
      ],
      "30D": [
        { label: "W1", sales: 14200, purchase: 7100, service: 24500 },
        { label: "W2", sales: 16800, purchase: 8900, service: 29100 },
        { label: "W3", sales: 15100, purchase: 6400, service: 26400 },
        { label: "W4", sales: 18500, purchase: 9200, service: 34600 },
      ],
      "12M": [
        { label: "Q1", sales: 165000, purchase: 88000, service: 290000 },
        { label: "Q2", sales: 192000, purchase: 104000, service: 340000 },
        { label: "Q3", sales: 210000, purchase: 112000, service: 385000 },
        { label: "Q4", sales: 245000, purchase: 126000, service: 430000 },
      ],
    },
  },
  "biz-retail": {
    sales: 68400,
    purchase: 49200,
    serviceIncome: 0,
    stockValue: 264500,
    due: 15400,
    series: {
      "7D": [
        { label: "Mon", sales: 9200, purchase: 7000, service: 0 },
        { label: "Tue", sales: 11400, purchase: 8500, service: 0 },
        { label: "Wed", sales: 8900, purchase: 4200, service: 0 },
        { label: "Thu", sales: 12800, purchase: 11000, service: 0 },
        { label: "Fri", sales: 10500, purchase: 6500, service: 0 },
        { label: "Sat", sales: 15600, purchase: 12000, service: 0 },
        { label: "Sun", sales: 11200, purchase: 7800, service: 0 },
      ],
      "30D": [
        { label: "W1", sales: 54000, purchase: 38000, service: 0 },
        { label: "W2", sales: 61200, purchase: 44500, service: 0 },
        { label: "W3", sales: 58900, purchase: 41000, service: 0 },
        { label: "W4", sales: 68400, purchase: 49200, service: 0 },
      ],
      "12M": [
        { label: "Q1", sales: 610000, purchase: 430000, service: 0 },
        { label: "Q2", sales: 690000, purchase: 485000, service: 0 },
        { label: "Q3", sales: 745000, purchase: 520000, service: 0 },
        { label: "Q4", sales: 820000, purchase: 575000, service: 0 },
      ],
    },
  },
};

export const LOW_STOCK_ITEMS: LowStockItem[] = [
  { id: "p-1", businessId: "biz-retail", name: "PD 20W Fast Charger", sku: "CHG-20W", stock: 3, reorder: 10 },
  { id: "p-2", businessId: "biz-service", name: "iPhone 12 OLED Display", sku: "DSP-IP12", stock: 1, reorder: 5 },
  { id: "p-3", businessId: "biz-retail", name: "Braided Type-C Cable", sku: "CBL-TC01", stock: 6, reorder: 15 },
  { id: "p-4", businessId: "biz-service", name: "Redmi Note 11 Battery", sku: "BAT-RN11", stock: 2, reorder: 6 },
];

export const RECENT_ACTIVITIES: ActivityItem[] = [
  { id: "a-1", businessId: "biz-service", title: "Service #SRV-1042 Completed", meta: "iPhone X Display • ৳3,500", status: "Paid", time: "12m ago" },
  { id: "a-2", businessId: "biz-retail", title: "POS Sale #INV-8821", meta: "3x Chargers, 1x Cable • ৳2,150", status: "Paid", time: "38m ago" },
  { id: "a-3", businessId: "biz-retail", title: "Purchase #PUR-309", meta: "Dhaka Accessories Hub • ৳14,000", status: "Partial", time: "2h ago" },
  { id: "a-4", businessId: "biz-service", title: "Service #SRV-1041 Received", meta: "Samsung A32 Charging IC • Due ৳1,200", status: "Pending", time: "4h ago" },
];

export const formatBDT = (val: number) => `৳${Math.round(val).toLocaleString("en-US")}`;

const cloneDefaultSeries = (): Record<DashboardPeriod, SeriesPoint[]> => ({
  "7D": DEFAULT_SERIES["7D"].map((d) => ({ ...d })),
  "30D": DEFAULT_SERIES["30D"].map((d) => ({ ...d })),
  "12M": DEFAULT_SERIES["12M"].map((d) => ({ ...d })),
});

export function getDashboardMetrics(
  activeBusinessId: string | "ALL",
  activeBusinesses: BusinessItem[],
  period: DashboardPeriod
): DashboardMetricsData {
  const multiplier = period === "7D" ? 1 : period === "30D" ? 3.8 : 42;

  if (activeBusinessId === "ALL") {
    const series = cloneDefaultSeries();
    const totals = activeBusinesses.reduce(
      (acc, biz) => {
        const m = MOCK_METRICS[biz.id];
        if (!m) return acc;

        acc.sales += m.sales * multiplier;
        acc.purchase += m.purchase * multiplier;
        acc.serviceIncome += m.serviceIncome * multiplier;
        acc.stockValue += m.stockValue;
        acc.due += m.due;

        (["7D", "30D", "12M"] as DashboardPeriod[]).forEach((p) => {
          m.series[p].forEach((pt, idx) => {
            series[p][idx].sales += pt.sales;
            series[p][idx].purchase += pt.purchase;
            series[p][idx].service += pt.service;
          });
        });
        return acc;
      },
      { sales: 0, purchase: 0, serviceIncome: 0, stockValue: 0, due: 0 }
    );

    return { ...totals, series };
  }

  const base = MOCK_METRICS[activeBusinessId];
  if (!base) {
    return {
      sales: 0,
      purchase: 0,
      serviceIncome: 0,
      stockValue: 0,
      due: 0,
      series: cloneDefaultSeries(),
    };
  }

  return {
    sales: base.sales * multiplier,
    purchase: base.purchase * multiplier,
    serviceIncome: base.serviceIncome * multiplier,
    stockValue: base.stockValue,
    due: base.due,
    series: base.series,
  };
}
