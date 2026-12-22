import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Search } from "lucide-react";
import { useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import type { BusinessItem } from "../../features/businesses/businessSlice";
import {
  ProductStatsRow,
  type ProductItem,
} from "../../components/products/ProductStatsRow";
import { ProductsTable } from "../../components/products/ProductsTable";

const INITIAL_PRODUCTS: ProductItem[] = [
  {
    id: "p-1",
    businessId: "biz-retail",
    name: "PD 20W Fast Charger",
    sku: "CHG-20W",
    category: "Chargers",
    unit: "pcs",
    cost: 420,
    price: 650,
    stock: 3,
    reorderLevel: 10,
    isActive: true,
    imageUrl: "https://www.avetic.fr/5731-large_default/59122-chargeur-rapide-usb-c-20w-blanc-puce-ic.jpg",
  },
  {
    id: "p-2",
    businessId: "biz-retail",
    name: "Braided Type-C Cable (1m)",
    sku: "CBL-TC01",
    category: "Cables",
    unit: "pcs",
    cost: 110,
    price: 220,
    stock: 24,
    reorderLevel: 15,
    isActive: true,
    imageUrl: "https://www.belkin.com/dw/image/v2/BGBH_PRD/on/demandware.static/-/Sites-master-product-catalog-blk/default/dwe387186a/images/hi-res/a/10b0177c689709d8_CAB004bt2MBK_BoostCharge_Braided_USB-C_to_USB-C_EVN1.jpg?sfrm=png",
  },
  {
    id: "p-3",
    businessId: "biz-retail",
    name: "10000mAh Power Bank",
    sku: "PB-10K",
    category: "Power Banks",
    unit: "pcs",
    cost: 950,
    price: 1450,
    stock: 12,
    reorderLevel: 5,
    isActive: true,
    imageUrl: "https://atlas-content-cdn.pixelsquid.com/stock-images/powerbank-64QvrZD-600.jpg",
  },
  {
    id: "p-4",
    businessId: "biz-retail",
    name: "Tempered Glass Guard (Universal)",
    sku: "GLS-UNI",
    category: "Protectors",
    unit: "pcs",
    cost: 35,
    price: 120,
    stock: 0,
    reorderLevel: 20,
    isActive: false,
    imageUrl: "https://digitalcontent.api.tesco.com/v2/media/marketplace/af762323-0c02-4cc7-a17c-b5415bf54a20/HSRdrwgQm0N54-3gLzMYNMsHY_262648928.jpeg?h=960&w=960",
  },
  {
    id: "p-5",
    businessId: "biz-service",
    name: "iPhone 12 OLED Display",
    sku: "DSP-IP12",
    category: "Displays",
    unit: "pcs",
    cost: 4200,
    price: 6500,
    stock: 1,
    reorderLevel: 5,
    isActive: true,
    imageUrl: "https://parts-store.pl/hpeciai/67ffdc580256869ae1100554a87b9e4a/pol_pl_Oryginalny-wyswietlacz-LCD-ekran-dotyk-digitizer-do-Apple-iPhone-13-OLED-Wymieniona-szyba-4144_1.jpg",
  },
  {
    id: "p-6",
    businessId: "biz-service",
    name: "Redmi Note 11 Battery",
    sku: "BAT-RN11",
    category: "Batteries",
    unit: "pcs",
    cost: 680,
    price: 1200,
    stock: 8,
    reorderLevel: 6,
    isActive: true,
    imageUrl: "https://vseplus.com/images/p/full/194828a.jpg",
  },
];

type StockFilter = "ALL" | "LOW_STOCK" | "INACTIVE";

export const ProductsPage: React.FC = () => {
  const { items: businesses, activeBusinessId } = useSelector(
    (s: RootState) => s.business
  );

  const [products, setProducts] = useState<ProductItem[]>(INITIAL_PRODUCTS);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("ALL");
  const [stockFilter, setStockFilter] = useState<StockFilter>("ALL");

  const businessNameMap = useMemo(() => {
    const map: Record<string, string> = {};
    businesses.forEach((b: BusinessItem) => {
      map[b.id] = b.name;
    });
    return map;
  }, [businesses]);

  const workspaceProducts = useMemo(
    () =>
      activeBusinessId === "ALL"
        ? products
        : products.filter((p) => p.businessId === activeBusinessId),
    [products, activeBusinessId]
  );

  const categories = useMemo(() => {
    const set = new Set(workspaceProducts.map((p) => p.category));
    return ["ALL", ...Array.from(set)];
  }, [workspaceProducts]);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return workspaceProducts.filter((p) => {
      if (category !== "ALL" && p.category !== category) return false;
      if (stockFilter === "LOW_STOCK" && (!p.isActive || p.stock > p.reorderLevel))
        return false;
      if (stockFilter === "INACTIVE" && p.isActive) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    });
  }, [workspaceProducts, category, stockFilter, search]);

  const handleToggleActive = (id: string) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isActive: !p.isActive } : p))
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="font-display font-semibold text-lg text-text-primary">
            Products
          </h2>
          <p className="text-xs text-text-muted">
            Catalog, pricing, margins, and reorder thresholds isolated by business.
          </p>
        </div>

        <Link
          to="/products/new"
          className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-lg bg-brand-primary hover:bg-brand-primary-hover text-white text-sm font-medium"
        >
          <Plus className="h-4 w-4" />
          New Product
        </Link>
      </div>

      <ProductStatsRow products={workspaceProducts} />

      <div className="bg-surface-card border border-border-subtle rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by product name, SKU, or category..."
            className="w-full h-10 pl-9 pr-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm focus:outline-none focus:border-brand-primary"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Filter by category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="h-10 px-3 rounded-lg border border-border-subtle bg-surface-card text-xs font-medium text-text-primary"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === "ALL" ? "All Categories" : cat}
              </option>
            ))}
          </select>

          <div className="inline-flex rounded-lg border border-border-subtle p-0.5 bg-surface-canvas">
            {(
              [
                { id: "ALL", label: "All" },
                { id: "LOW_STOCK", label: "Low Stock" },
                { id: "INACTIVE", label: "Inactive" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStockFilter(tab.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium ${
                  stockFilter === tab.id
                    ? "bg-surface-card text-text-primary shadow-xs"
                    : "text-text-muted"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <ProductsTable
        products={filteredProducts}
        showBusinessColumn={activeBusinessId === "ALL"}
        businessNameMap={businessNameMap}
        onToggleActive={handleToggleActive}
      />
    </div>
  );
};
