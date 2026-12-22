/* eslint-disable react-refresh/only-export-components */
import { Route } from "react-router-dom";
import { DashboardPage } from "../pages/home/DashboardPage";
import { BusinessesPage } from "../pages/businesses/BusinessesPage";
import { NewBusinessPage } from "../pages/businesses/NewBusinessPage";

import { ProductsPage } from "../pages/products/ProductsPage";
import { NewProductPage } from "../pages/products/NewProductPage";
import { InventoryPage } from "../pages/inventory/InventoryPage";
import { CustomersPage } from "../pages/customers/CustomersPage";
import { SuppliersPage } from "../pages/suppliers/SuppliersPage";
import { PurchasesPage } from "../pages/purchases/PurchasesPage";
import { NewPurchasePage } from "../pages/purchases/NewPurchasePage";
import { PosPage } from "../pages/pos/PosPage";
import { SalesPage } from "../pages/sales/SalesPage";
import { ServicesPage } from "../pages/services/ServicesPage";
import { FinancePage } from "../pages/finance/FinancePage";
import { ReportsPage } from "../pages/reports/ReportsPage";
import { SyncPage } from "../pages/sync/SyncPage";
import { SettingsPage } from "../pages/settings/SettingsPage";

export const publicRoutes = (
  <>
    {/* <Route index path="/" element={<DashboardPage />} /> */}
    <Route path="/pos" element={<PosPage />} />
    <Route path="/" element={<PosPage />} />
    
    <Route index path="/dashboard" element={<DashboardPage />} />
    <Route path="/businesses" element={<BusinessesPage />} />
    <Route path="/businesses/new" element={<NewBusinessPage />} />

    <Route path="/products" element={<ProductsPage />} />
    <Route path="/products/new" element={<NewProductPage />} />
    <Route path="/inventory" element={<InventoryPage />} />
    <Route path="/customers" element={<CustomersPage />} />
    <Route path="/suppliers" element={<SuppliersPage />} />
    <Route path="/purchases" element={<PurchasesPage />} />
    <Route path="/purchases/new" element={<NewPurchasePage />} />

    <Route path="/sales" element={<SalesPage />} />
    <Route path="/services" element={<ServicesPage />} />
    <Route path="/finance" element={<FinancePage />} />
    <Route path="/reports" element={<ReportsPage />} />
    <Route path="/sync" element={<SyncPage />} />
    <Route path="/settings" element={<SettingsPage />} />
  </>
);
