import React, { useMemo, useState } from "react";
import { Save } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../app/store";
import {
  setActiveBusiness,
  type BusinessItem,
} from "../../features/businesses/businessSlice";
import { WorkspaceSettingsCard } from "../../components/settings/WorkspaceSettingsCard";
import {
  PosPreferencesCard,
  type PosSettingsState,
} from "../../components/settings/PosPreferencesCard";
import { StorageBackupCard } from "../../components/settings/StorageBackupCard";

const DEFAULT_POS_SETTINGS: PosSettingsState = {
  currencySymbol: "৳",
  receiptHeader: "Thank you for shopping with us",
  receiptFooter: "Keep receipt for warranty & due verification",
  defaultPaymentMethod: "CASH",
  requireCustomerForDue: true,
  autoPrintReceipt: false,
};

const STORAGE_KEY = "pos_pwa_settings_v1";

const loadInitialPosSettings = (): PosSettingsState => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_POS_SETTINGS;
    return { ...DEFAULT_POS_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_POS_SETTINGS;
  }
};

export const SettingsPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { items: reduxBusinesses, activeBusinessId } = useSelector(
    (s: RootState) => s.business
  );

  const [localBusinesses, setLocalBusinesses] =
    useState<BusinessItem[]>(reduxBusinesses);
  const [posSettings, setPosSettings] = useState<PosSettingsState>(
    loadInitialPosSettings
  );
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const businesses = useMemo(
    () => (localBusinesses.length > 0 ? localBusinesses : reduxBusinesses),
    [localBusinesses, reduxBusinesses]
  );

  const handleCreateBusiness = (data: {
    name: string;
    code: string;
    type: "RETAIL" | "SERVICE" | "HYBRID";
  }) => {
    const created: BusinessItem = {
      id: `biz-${Date.now()}`,
      name: data.name,
      code: data.code,
      type: data.type,
      isArchived: false,
    } as BusinessItem;

    setLocalBusinesses((prev) => [...prev, created]);
    dispatch(setActiveBusiness(created.id));
    setSavedNotice(`Created and switched to "${created.name}".`);
  };

  const handleToggleArchive = (id: string) => {
    setLocalBusinesses((prev) =>
      prev.map((b) => (b.id === id ? { ...b, isArchived: !b.isArchived } : b))
    );
    if (activeBusinessId === id) {
      dispatch(setActiveBusiness("ALL"));
    }
  };

  const handleSaveSettings = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(posSettings));
      setSavedNotice("POS & receipt preferences saved locally.");
    } catch {
      setSavedNotice("Could not write to localStorage.");
    }
  };

  const handleExportSnapshot = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      activeBusinessId,
      businesses,
      posSettings,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "workspace-settings-snapshot.json";
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImportSnapshot = async (file: File) => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (Array.isArray(parsed.businesses)) {
        setLocalBusinesses(parsed.businesses);
      }
      if (parsed.posSettings) {
        const merged = { ...DEFAULT_POS_SETTINGS, ...parsed.posSettings };
        setPosSettings(merged);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
      }
      setSavedNotice(`Imported snapshot from "${file.name}".`);
    } catch {
      setSavedNotice("Invalid JSON snapshot file.");
    }
  };

  const handleResetPreferences = () => {
    setPosSettings(DEFAULT_POS_SETTINGS);
    localStorage.removeItem(STORAGE_KEY);
    setSavedNotice("Preferences reset to defaults.");
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="font-display font-semibold text-lg text-text-primary">
            Settings
          </h2>
          <p className="text-xs text-text-muted">
            Workspaces, POS counter rules, and offline backup/restore controls.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSaveSettings}
          className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-lg bg-brand-primary hover:bg-brand-primary-hover text-white text-sm font-medium"
        >
          <Save className="h-4 w-4" />
          Save Preferences
        </button>
      </div>

      {savedNotice && (
        <div className="p-3 rounded-xl bg-brand-soft text-brand-primary text-xs font-medium">
          {savedNotice}
        </div>
      )}

      <WorkspaceSettingsCard
        businesses={businesses}
        activeBusinessId={activeBusinessId}
        onSelectBusiness={(id) => dispatch(setActiveBusiness(id))}
        onCreateBusiness={handleCreateBusiness}
        onToggleArchive={handleToggleArchive}
      />

      <PosPreferencesCard value={posSettings} onChange={setPosSettings} />

      <StorageBackupCard
        onExportSnapshot={handleExportSnapshot}
        onImportSnapshot={handleImportSnapshot}
        onResetPreferences={handleResetPreferences}
      />
    </div>
  );
};
