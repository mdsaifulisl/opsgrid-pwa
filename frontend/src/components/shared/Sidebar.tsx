import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Building2,
  PlusCircle,
  Package,
  Boxes,
  Users,
  Truck,
  ShoppingBag,
  ClipboardList,
  ShoppingCart,
  Receipt,
  Wrench,
  Wallet,
  BarChart3,
  RefreshCw,
  Settings,
  LogIn,
  ChevronDown,
  X,
} from "lucide-react";

interface NavItem {
  label: string;
  to: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

const navGroups: NavGroup[] = [
  {
    title: "Overview",
    items: [{ label: "Dashboard", to: "/", icon: LayoutDashboard }],
  },
  {
    title: "Businesses",
    items: [
      { label: "Businesses", to: "/businesses", icon: Building2 },
      { label: "New Business", to: "/businesses/new", icon: PlusCircle },
    ],
  },
  {
    title: "Catalog & Stock",
    items: [
      { label: "Products", to: "/products", icon: Package },
      { label: "New Product", to: "/products/new", icon: PlusCircle },
      { label: "Inventory", to: "/inventory", icon: Boxes },
    ],
  },
  {
    title: "Parties",
    items: [
      { label: "Customers", to: "/customers", icon: Users },
      { label: "Suppliers", to: "/suppliers", icon: Truck },
    ],
  },
  {
    title: "Purchases",
    items: [
      { label: "Purchases", to: "/purchases", icon: ClipboardList },
      { label: "New Purchase", to: "/purchases/new", icon: ShoppingBag },
    ],
  },
  {
    title: "Sales & POS",
    items: [
      { label: "POS", to: "/pos", icon: ShoppingCart },
      { label: "Sales", to: "/sales", icon: Receipt },
    ],
  },
  {
    title: "Servicing",
    items: [
      { label: "Services", to: "/services", icon: Wrench },
      
    ],
  },
  {
    title: "Finance & Sync",
    items: [
      { label: "Finance", to: "/finance", icon: Wallet },
      { label: "Reports", to: "/reports", icon: BarChart3 },
      { label: "Sync Center", to: "/sync", icon: RefreshCw },
      { label: "Settings", to: "/settings", icon: Settings },
      { label: "Login", to: "/login", icon: LogIn },
    ],
  },
];

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const SidebarContent: React.FC<{ onNavigate?: () => void }> = ({ onNavigate }) => {
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});

  const toggleGroup = (title: string) => {
    setCollapsedGroups((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <div className="flex h-full flex-col bg-surface-sidebar text-white border-r border-surface-sidebar-hover">
      <div className="h-16 px-4 flex items-center gap-2.5 border-b border-surface-sidebar-hover shrink-0">
        <div className="h-9 w-9 rounded-lg bg-brand-primary text-white flex items-center justify-center font-display font-bold text-sm">
          MB
        </div>
        <div className="leading-tight">
          <div className="font-display font-semibold text-sm text-white">
            MultiBiz POS
          </div>
          <div className="text-[11px] text-white/80">Offline Workspace</div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-4">
        {navGroups.map((group) => {
          const isCollapsed = !!collapsedGroups[group.title];
          return (
            <div key={group.title}>
              <button
                type="button"
                onClick={() => toggleGroup(group.title)}
                className="w-full flex items-center justify-between px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-white/75 hover:text-white"
              >
                <span>{group.title}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-white/75 transition-transform ${
                    isCollapsed ? "-rotate-90" : ""
                  }`}
                />
              </button>

              {!isCollapsed && (
                <div className="mt-1 space-y-0.5">
                  {group.items.map(({ label, to, icon: Icon }) => (
                    <NavLink
                      key={to}
                      to={to}
                      onClick={onNavigate}
                      className={({ isActive }) =>
                        `flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                          isActive
                            ? "bg-brand-primary text-white"
                            : "text-white/90 hover:bg-surface-sidebar-hover hover:text-white"
                        }`
                      }
                    >
                      <Icon className="h-4 w-4 shrink-0 text-white" />
                      <span className="truncate">{label}</span>
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </div>
  );
};

export const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, onCloseMobile }) => {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-64">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-brand-secondary/40 backdrop-blur-[1px]"
            onClick={onCloseMobile}
          />
          <aside className="relative z-10 w-72 max-w-[82vw] h-full">
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close sidebar"
              className="absolute top-3.5 right-3 p-1.5 rounded-lg text-white hover:bg-surface-sidebar-hover"
            >
              <X className="h-5 w-5" />
            </button>
            <SidebarContent onNavigate={onCloseMobile} />
          </aside>
        </div>
      )}
    </>
  );
};
