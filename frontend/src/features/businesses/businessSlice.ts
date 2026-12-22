/* eslint-disable @typescript-eslint/no-explicit-any */
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type BusinessType = "RETAIL" | "SERVICE" | "HYBRID" | "CUSTOM";

export interface BusinessModules {
  products: boolean;
  inventory: boolean;
  purchases: boolean;
  sales: boolean;
  services: boolean;
  finance: boolean;
  reports: boolean;
}

export interface BusinessItem {
  [x: string]: any;
  id: string;
  name: string;
  type: BusinessType;
  phone?: string;
  email?: string;
  address?: string;
  currency?: string;
  logoUrl?: string;
  description?: string;
  isArchived?: boolean;
  modules?: BusinessModules;
  createdAt?: string;
}

interface BusinessState {
  items: BusinessItem[];
  activeBusinessId: string | "ALL";
}

const DEFAULT_MODULES: Record<BusinessType, BusinessModules> = {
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
    purchases: true,
    sales: true,
    services: true,
    finance: true,
    reports: true,
  },
};

const initialState: BusinessState = {
  items: [
    {
      id: "biz-service",
      name: "Mobile Servicing",
      type: "SERVICE",
      currency: "BDT",
      modules: DEFAULT_MODULES.SERVICE,
    },
    {
      id: "biz-retail",
      name: "Chargers & Accessories",
      type: "RETAIL",
      currency: "BDT",
      modules: DEFAULT_MODULES.RETAIL,
    },
  ],
  activeBusinessId: "ALL",
};


const businessSlice = createSlice({
  name: "business",
  initialState,
  reducers: {
    setActiveBusiness: (state, action: PayloadAction<string | "ALL">) => {
      state.activeBusinessId = action.payload;
    },
    addBusiness: (state, action: PayloadAction<BusinessItem>) => {
      const modules = action.payload.modules ?? DEFAULT_MODULES[action.payload.type];
      const item: BusinessItem = {
        currency: "BDT",
        isArchived: false,
        createdAt: new Date().toISOString(),
        ...action.payload,
        modules,
      };
      state.items.push(item);
      state.activeBusinessId = item.id;
    },
    updateBusiness: (
      state,
      action: PayloadAction<{ id: string; changes: Partial<BusinessItem> }>
    ) => {
      const target = state.items.find((b) => b.id === action.payload.id);
      if (target) {
        Object.assign(target, action.payload.changes);
      }
    },
    toggleArchiveBusiness: (state, action: PayloadAction<string>) => {
      const target = state.items.find((b) => b.id === action.payload);
      if (target) {
        target.isArchived = !target.isArchived;
        if (target.isArchived && state.activeBusinessId === target.id) {
          const fallback = state.items.find((b) => !b.isArchived);
          state.activeBusinessId = fallback ? fallback.id : "ALL";
        }
      }
    },
    updateBusinessModules: (
      state,
      action: PayloadAction<{ id: string; modules: Partial<BusinessModules> }>
    ) => {
      const target = state.items.find((b) => b.id === action.payload.id);
      if (target) {
        target.modules = {
          ...(target.modules ?? DEFAULT_MODULES[target.type]),
          ...action.payload.modules,
        };
      }
    },
    setBusinesses: (state, action: PayloadAction<BusinessItem[]>) => {
      state.items = action.payload;
      if (
        state.activeBusinessId !== "ALL" &&
        !action.payload.some((b) => b.id === state.activeBusinessId && !b.isArchived)
      ) {
        const firstActive = action.payload.find((b) => !b.isArchived);
        state.activeBusinessId = firstActive ? firstActive.id : "ALL";
      }
    },
  },
});

export const {
  setActiveBusiness,
  addBusiness,
  updateBusiness,
  toggleArchiveBusiness,
  updateBusinessModules,
  setBusinesses,
} = businessSlice.actions;

export default businessSlice.reducer;
