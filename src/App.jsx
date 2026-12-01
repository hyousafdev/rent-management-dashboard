// ─── App ──────────────────────────────────────────────────────────────────────
// React Router: har page lazy-loaded hai (code splitting), pehli dafa visit par hi download hota hai.
import { lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';

const DashboardPage = lazy(() => import('./features/dashboard/DashboardPage'));
const TenantsPage = lazy(() => import('./features/tenants/TenantsPage'));
const PropertiesPage = lazy(() => import('./features/properties/PropertiesPage'));
const PaymentsPage = lazy(() => import('./features/payments/PaymentsPage'));
const ExpensesPage = lazy(() => import('./features/expenses/ExpensesPage'));
const ReportsPage = lazy(() => import('./features/reports/ReportsPage'));

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Saare pages AppLayout (sidebar + navbar) ke andar render hote hain */}
        <Route element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="tenants" element={<TenantsPage />} />
          <Route path="properties" element={<PropertiesPage />} />
          <Route path="payments" element={<PaymentsPage />} />
          <Route path="expenses" element={<ExpensesPage />} />
          <Route path="reports" element={<ReportsPage />} />
        </Route>

        {/* Ghalat URL: Dashboard par wapas */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}