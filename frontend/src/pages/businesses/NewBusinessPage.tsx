import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Building2 } from "lucide-react";
import { useDispatch } from "react-redux";
import {
  addBusiness,
  type BusinessModules,
  type BusinessType,
} from "../../features/businesses/businessSlice";
import { BusinessTypeSelector } from "../../components/businesses/BusinessTypeSelector";
import { BusinessModuleToggles } from "../../components/businesses/BusinessModuleToggles";

const PRESET_MODULES: Record<BusinessType, BusinessModules> = {
  RETAIL: {
    products: true,
    inventory: true,
    purchases: true,
    sales: true,
    services: false,
    finance: true,
    reports: true,
  },
  SERVICE: {
    products: false,
    inventory: true,
    purchases: true,
    sales: false,
    services: true,
    finance: true,
    reports: true,
  },
  HYBRID: {
    products: true,
    inventory: true,
    purchases: true,
    sales: true,
    services: true,
    finance: true,
    reports: true,
  },
  CUSTOM: {
    products: true,
    inventory: true,
    purchases: false,
    sales: true,
    services: false,
    finance: true,
    reports: true,
  },
};

export const NewBusinessPage: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [name, setName] = useState("");
  const [type, setType] = useState<BusinessType>("HYBRID");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [currency, setCurrency] = useState("BDT");
  const [description, setDescription] = useState("");
  const [modules, setModules] = useState<BusinessModules>(PRESET_MODULES.HYBRID);
  const [error, setError] = useState<string | null>(null);

  const handleTypeChange = (nextType: BusinessType) => {
    setType(nextType);
    setModules({ ...PRESET_MODULES[nextType] });
  };

  const handleToggleModule = (key: keyof BusinessModules) => {
    setModules((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      setError("Business name is required.");
      return;
    }

    const slug = trimmedName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    dispatch(
      addBusiness({
        id: `biz-${slug || "unit"}-${Date.now()}`,
        name: trimmedName,
        type,
        phone: phone.trim() || undefined,
        email: email.trim() || undefined,
        address: address.trim() || undefined,
        currency,
        description: description.trim() || undefined,
        modules,
        isArchived: false,
        createdAt: new Date().toISOString(),
      })
    );

    navigate("/businesses");
  };

  return (
    <div className="max-w-4xl space-y-5">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-text-secondary hover:text-text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-surface-card border border-border-subtle rounded-xl p-5 sm:p-6 space-y-6"
      >
        <div className="flex items-center gap-3 pb-4 border-b border-border-subtle">
          <div className="h-10 w-10 rounded-lg bg-brand-soft text-brand-primary flex items-center justify-center shrink-0">
            <Building2 className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display font-semibold text-lg text-text-primary">
              Create New Business
            </h2>
            <p className="text-xs text-text-muted">
              Configure a new isolated business unit and switch to it automatically on save.
            </p>
          </div>
        </div>

        {error && (
          <div className="p-3 rounded-lg bg-status-danger-bg text-status-danger-text text-xs font-medium">
            {error}
          </div>
        )}

        {/* Basic Info */}
        <section className="space-y-4">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-text-muted">
            Basic Details
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label
                htmlFor="biz-name"
                className="block text-xs font-medium text-text-secondary mb-1"
              >
                Business Name *
              </label>
              <input
                id="biz-name"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="e.g. Khilgaon Mobile Care"
                className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm focus:outline-none focus:border-brand-primary"
              />
            </div>

            <div>
              <label
                htmlFor="biz-currency"
                className="block text-xs font-medium text-text-secondary mb-1"
              >
                Currency
              </label>
              <select
                id="biz-currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm text-text-primary focus:outline-none focus:border-brand-primary"
              >
                <option value="BDT">BDT (৳)</option>
                <option value="USD">USD ($)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="biz-phone"
                className="block text-xs font-medium text-text-secondary mb-1"
              >
                Phone Number
              </label>
              <input
                id="biz-phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="01XXXXXXXXX"
                className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm focus:outline-none focus:border-brand-primary"
              />
            </div>

            <div>
              <label
                htmlFor="biz-email"
                className="block text-xs font-medium text-text-secondary mb-1"
              >
                Email (Optional)
              </label>
              <input
                id="biz-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="shop@example.com"
                className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm focus:outline-none focus:border-brand-primary"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="biz-address"
              className="block text-xs font-medium text-text-secondary mb-1"
            >
              Address
            </label>
            <input
              id="biz-address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Street, market, or branch address"
              className="w-full h-10 px-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm focus:outline-none focus:border-brand-primary"
            />
          </div>

          <div>
            <label
              htmlFor="biz-desc"
              className="block text-xs font-medium text-text-secondary mb-1"
            >
              Notes / Description
            </label>
            <textarea
              id="biz-desc"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Optional notes about invoice header or branch scope..."
              className="w-full p-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm focus:outline-none focus:border-brand-primary"
            />
          </div>
        </section>

        {/* Business Type */}
        <section className="space-y-3 pt-2 border-t border-border-subtle">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-text-muted">
            Business Type
          </h3>
          <BusinessTypeSelector value={type} onChange={handleTypeChange} />
        </section>

        {/* Module Toggles */}
        <section className="space-y-3 pt-2 border-t border-border-subtle">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-text-muted">
              Enabled Modules
            </h3>
            <span className="text-[11px] text-text-muted">
              Presets auto-apply when switching type
            </span>
          </div>
          <BusinessModuleToggles modules={modules} onToggle={handleToggleModule} />
        </section>

        {/* Actions */}
        <div className="pt-4 border-t border-border-subtle flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5">
          <button
            type="button"
            onClick={() => navigate("/businesses")}
            className="h-10 px-4 rounded-lg border border-border-subtle text-sm font-medium text-text-secondary hover:bg-surface-muted"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="h-10 px-5 rounded-lg bg-brand-primary hover:bg-brand-primary-hover text-white text-sm font-medium"
          >
            Create Business
          </button>
        </div>
      </form>
    </div>
  );
};
