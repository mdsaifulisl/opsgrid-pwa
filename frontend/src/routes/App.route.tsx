
import { Routes, Route } from 'react-router-dom';

import { MainLayout } from '../layouts/MainLayout';
import { publicRoutes } from './Public.route';
import { sellerRoutes } from './Seller.route';
// import { DashboardLayout } from '../layouts/DashboardLayout'

export const AppRoutes: React.FC = () => {

    return (
        <Routes>
            {/* <Route path="/" element={<DashboardLayout />} > </Route> */}
            <Route path="/" element={<MainLayout />} >
                {publicRoutes}
            </Route>

            <Route path="/seller" element={<MainLayout />} >
                {sellerRoutes}
            </Route>

        </Routes>
    );

    
}