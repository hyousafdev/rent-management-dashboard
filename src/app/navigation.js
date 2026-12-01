// ─── Navigation config ────────────────────────────────────────────────────────
// Sidebar menu aur Navbar ka page title dono yahin se aate hain.
import { LayoutDashboard, Users, Building2, CreditCard, Receipt, BarChart3 } from 'lucide-react';

export const NAV_ITEMS = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/tenants', label: 'Tenants', icon: Users },
  { path: '/properties', label: 'Properties', icon: Building2 },
  { path: '/payments', label: 'Payments', icon: CreditCard },
  { path: '/expenses', label: 'Expenses', icon: Receipt },
  { path: '/reports', label: 'Reports', icon: BarChart3 },
];