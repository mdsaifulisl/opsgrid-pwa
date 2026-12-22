import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, Wifi, WifiOff, Plus, RefreshCw, Settings } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import { setActiveBusiness } from "../../features/businesses/businessSlice";

const routeTitles: Record<string, string> = {
  "/login": "Login",
  "/dashboard": "Dashboard",
  "/businesses": "Businesses",
  "/businesses/new": "New Business",
  "/products": "Products",
  "/products/new": "New Product",
  "/inventory": "Inventory",
  "/customers": "Customers",
  "/suppliers": "Suppliers",
  "/purchases/new": "New Purchase",
  "/purchases": "Purchases",
  "/pos": "POS Terminal",
  "/sales": "Sales",
  "/services": "Service Jobs",
  "/services/new": "New Service Job",
  "/finance": "Finance",
  "/reports": "Reports",
  "/sync": "Sync Center",
  "/settings": "Settings",
};

interface TopHeaderProps {
  onOpenMobileMenu: () => void;
  pendingSyncCount?: number;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  onOpenMobileMenu,
  pendingSyncCount = 0,
}) => {
  const { pathname } = useLocation();
  const dispatch = useDispatch();
  const { items, activeBusinessId } = useSelector((s: RootState) => s.business);
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  const title = routeTitles[pathname] ?? "Workspace";

  return (
    <header className="sticky top-0 z-20 h-16 bg-surface-card/95 backdrop-blur border-b border-border-subtle px-4 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden p-2 rounded-lg text-text-secondary hover:bg-surface-muted"
        >
          <Menu className="h-5 w-5" />
        </button>

        <h1 className="font-display font-semibold text-base sm:text-lg text-text-primary truncate">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        <select
          aria-label="Select active business"
          value={activeBusinessId}
          onChange={(e) => dispatch(setActiveBusiness(e.target.value))}
          className="h-9 rounded-lg border border-border-subtle bg-surface-card px-2.5 text-xs sm:text-sm font-medium text-text-primary max-w-[155px] sm:max-w-[220px] truncate focus:outline-none focus:border-brand-primary"
        >
          {items
            .filter((b) => !b.isArchived)
            .map((biz) => (
              <option key={biz.id} value={biz.id}>
                {biz.name}
              </option>
            ))}
          <option value="ALL">All Businesses</option>
        </select>

        <Link
          to="/pos"
          className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-brand-primary hover:bg-brand-primary-hover text-white text-xs sm:text-sm font-medium transition-colors"
        >
          <Plus className="h-4 w-4" />
          POS
        </Link>

        <Link
          to="/sync"
          title="Sync Center"
          aria-label="Sync Center"
          className="relative inline-flex items-center justify-center h-9 w-9 rounded-lg border border-border-subtle bg-surface-card text-text-secondary hover:bg-surface-muted"
        >
          <RefreshCw className="h-4 w-4" />
          {pendingSyncCount > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-status-offline text-white text-[10px] font-bold flex items-center justify-center">
              {pendingSyncCount}
            </span>
          )}
        </Link>

        <Link
          to="/settings"
          title="Settings"
          aria-label="Settings"
          className="hidden md:inline-flex items-center justify-center h-9 w-9 rounded-lg border border-border-subtle bg-surface-card text-text-secondary hover:bg-surface-muted"
        >
          <Settings className="h-4 w-4" />
        </Link>

        <span
          className={`inline-flex items-center gap-1.5 h-9 px-2.5 rounded-full text-xs font-medium ${
            isOnline
              ? "bg-emerald-50 text-status-online"
              : "bg-amber-50 text-status-offline"
          }`}
        >
          {isOnline ? <Wifi className="h-3.5 w-3.5" /> : <WifiOff className="h-3.5 w-3.5" />}
          <span className="hidden sm:inline">{isOnline ? "Online" : "Offline"}</span>
        </span>
      </div>
    </header>
  );
};
