/* eslint-disable react-hooks/set-state-in-effect */
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Package, Sparkles } from "lucide-react";
import { useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import type { BusinessItem } from "../../features/businesses/businessSlice";
import { ProductImageUploader } from "../../components/products/ProductImageUploader";
import { generateProductSku } from "../../utils/skuGenerator";

export const NewProductPage: React.FC = () => {
  const navigate = useNavigate();
  const { items: businesses, activeBusinessId } = useSelector(
    (s: RootState) => s.business
  );

  const activeBusinesses = useMemo(
    () => businesses.filter((b: BusinessItem) => !b.isArchived),
    [businesses]
  );

  const defaultBizId =
    activeBusinessId !== "ALL"
      ? activeBusinessId
      : activeBusinesses[0]?.id ?? "biz-retail";

  const [businessId, setBusinessId] = useState(defaultBizId);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Chargers");
  const [sku, setSku] = useState(() =>
    generateProductSku({ businessId: defaultBizId, category: "Chargers" })
  );
  const [isSkuManual, setIsSkuManual] = useState(false);
  const [unit, setUnit] = useState("pcs");
  const [cost, setCost] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("0");
  const [reorderLevel, setReorderLevel] = useState("5");
  const [isActive, setIsActive] = useState(true);
  const [imageUrl, setImageUrl] = useState<string | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isSkuManual) return;
    setSku(generateProductSku({ businessId, category, name }));
  }, [businessId, category, name, isSkuManual]);

  const handleRegenerateSku = () => {
    setIsSkuManual(false);
    setSku(generateProductSku({ businessId, category, name }));
  };

  const numericCost = Number(cost) || 0;
  const numericPrice = Number(price) || 0;
  const marginPercent =
    numericPrice > 0
      ? Math.round(((numericPrice - numericCost) / numericPrice) * 100)
      : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Product name is required.");
      return;
    }

    const finalSku =
      sku.trim().toUpperCase() ||
      generateProductSku({ businessId, category, name });

    // Frontend demo payload (ready for Dexie.js / state integration)
    const newProduct = {
      id: `prod-${Date.now()}`,
      businessId,
      name: name.trim(),
      sku: finalSku,
      category: category.trim() || "General",
      unit,
      cost: numericCost,
      price: numericPrice,
      stock: Math.max(0, Number(stock) || 0),
      reorderLevel: Math.max(0, Number(reorderLevel) || 0),
      isActive,
      imageUrl,
    };

    void newProduct;
    navigate("/products");
  };

  return (
    <div className="max-w-4xl space-y-5">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-text-secondary hover:text-text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      <form
        onSubmit={handleSubmit}
        className="bg-surface-card border border-border-subtle rounded-xl p-5 sm:p-6 space-y-6"
      >
        <div className="flex items-center gap-3 pb-4 border-b border-border-subtle">
          <div className="h-10 w-10 rounded-lg bg-brand-soft text-brand-primary flex items-center justify-center shrink-0">
            <Package className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display font-semibold text-lg text-text-primary">
              Add New Product
            </h2>
            <p className="text-xs text-text-muted">
              Upload a photo from your folder, assign a workspace, and set stock limits.
            </p>
          </div>
        </div>

        {error && (
          <div className="p-3 rounded-lg bg-status-danger-bg text-status-danger-text text-xs font-medium">
            {error}
          </div>
        )}

        {/* Folder Image Upload */}
        <section className="space-y-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted">
            Product Photo
          </label>
          <ProductImageUploader value={imageUrl} onChange={setImageUrl} maxSizeMB={2} />
        </section>

        {/* Basic Details */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="prod-biz"
              className="block text-xs font-medium text-text-secondary mb-1"
            >
              Business Workspace *
            </label>
            <select
              id="prod-biz"
              value={businessId}
              onChange={(e) => setBusinessId(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm text-text-primary focus:outline-none focus:border-brand-primary"
            >
              {activeBusinesses.map((biz: BusinessItem) => (
                <option key={biz.id} value={biz.id}>
                  {biz.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label
                htmlFor="prod-sku"
                className="block text-xs font-medium text-text-secondary"
              >
                SKU / Barcode (Auto)
              </label>
              <button
                type="button"
                onClick={handleRegenerateSku}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-brand-primary hover:underline"
              >
                <Sparkles className="h-3 w-3" />
                Regenerate
              </button>
            </div>
            <input
              id="prod-sku"
              value={sku}
              onChange={(e) => {
                setIsSkuManual(true);
                setSku(e.target.value.toUpperCase());
              }}
              placeholder="Auto-generated SKU"
              className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm font-mono uppercase focus:outline-none focus:border-brand-primary"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="prod-name"
              className="block text-xs font-medium text-text-secondary mb-1"
            >
              Product Name *
            </label>
            <input
              id="prod-name"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError(null);
              }}
              placeholder="e.g. GaN 30W Fast Charger"
              className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm focus:outline-none focus:border-brand-primary"
            />
          </div>

          <div>
            <label
              htmlFor="prod-cat"
              className="block text-xs font-medium text-text-secondary mb-1"
            >
              Category
            </label>
            <input
              id="prod-cat"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Chargers, Cables, Displays..."
              className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm focus:outline-none focus:border-brand-primary"
            />
          </div>

          <div>
            <label
              htmlFor="prod-unit"
              className="block text-xs font-medium text-text-secondary mb-1"
            >
              Unit
            </label>
            <select
              id="prod-unit"
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm focus:outline-none focus:border-brand-primary"
            >
              <option value="pcs">pcs</option>
              <option value="box">box</option>
              <option value="set">set</option>
              <option value="pair">pair</option>
            </select>
          </div>
        </section>

        {/* Pricing & Stock */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 border-t border-border-subtle">
          <div>
            <label
              htmlFor="prod-cost"
              className="block text-xs font-medium text-text-secondary mb-1"
            >
              Cost Price (৳)
            </label>
            <input
              id="prod-cost"
              type="number"
              min={0}
              value={cost}
              onChange={(e) => setCost(e.target.value)}
              placeholder="0"
              className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm focus:outline-none focus:border-brand-primary"
            />
          </div>

          <div>
            <label
              htmlFor="prod-price"
              className="block text-xs font-medium text-text-secondary mb-1"
            >
              Sale Price (৳)
            </label>
            <input
              id="prod-price"
              type="number"
              min={0}
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="0"
              className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm focus:outline-none focus:border-brand-primary"
            />
          </div>

          <div>
            <label
              htmlFor="prod-stock"
              className="block text-xs font-medium text-text-secondary mb-1"
            >
              Opening Stock
            </label>
            <input
              id="prod-stock"
              type="number"
              min={0}
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm focus:outline-none focus:border-brand-primary"
            />
          </div>

          <div>
            <label
              htmlFor="prod-reorder"
              className="block text-xs font-medium text-text-secondary mb-1"
            >
              Low Stock Alert
            </label>
            <input
              id="prod-reorder"
              type="number"
              min={0}
              value={reorderLevel}
              onChange={(e) => setReorderLevel(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm focus:outline-none focus:border-brand-primary"
            />
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border-subtle">
          <div className="text-xs text-text-secondary">
            Estimated Margin:{" "}
            <span className="font-semibold text-text-primary">{marginPercent}%</span>
          </div>

          <label className="inline-flex items-center gap-2 text-xs font-medium text-text-primary cursor-pointer">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="h-4 w-4 rounded accent-brand-primary"
            />
            Active in POS & catalog
          </label>
        </div>

        {/* Actions */}
        <div className="pt-3 border-t border-border-subtle flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5">
          <button
            type="button"
            onClick={() => navigate("/products")}
            className="h-10 px-4 rounded-lg border border-border-subtle text-sm font-medium text-text-secondary hover:bg-surface-muted"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="h-10 px-5 rounded-lg bg-brand-primary hover:bg-brand-primary-hover text-white text-sm font-medium"
          >
            Save Product
          </button>
        </div>
      </form>
    </div>
  );
};
