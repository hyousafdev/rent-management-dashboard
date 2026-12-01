// ─── Dashboard Page ───────────────────────────────────────────────────────────
// 4 summary cards + 3 Nivo charts. Sara data Redux selectors se aata hai.
import { useSelector } from 'react-redux';
import { Building2, DoorOpen, Wallet, CircleAlert } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import RevenueChart from './RevenueChart';
import OccupancyChart from './OccupancyChart';
import PaymentsChart from './PaymentsChart';
import { selectDarkMode } from '../ui/uiSlice';
import { selectOccupancy } from '../properties/propertiesSlice';
import { selectAllTenants, selectMonthlyIncome } from '../tenants/tenantsSlice';
import { selectPaymentSummary, selectMonthlyCollection } from '../payments/paymentsSlice';
import { formatRs } from '../../utils/format';

export default function DashboardPage() {
  const dark = useSelector(selectDarkMode); // charts ka theme isi se badalta hai
  const occupancy = useSelector(selectOccupancy);
  const tenants = useSelector(selectAllTenants);
  const monthlyIncome = useSelector(selectMonthlyIncome);
  const payments = useSelector(selectPaymentSummary);
  const months = useSelector(selectMonthlyCollection);

  const occupancyRate = occupancy.total ? Math.round((occupancy.occupied / occupancy.total) * 100) : 0;

  return (
    <div className="page-wrapper">
      <PageHeader title="Dashboard" subtitle="Overview of your rental portfolio" />

      {/* Summary cards */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Properties"
          value={occupancy.total}
          subtitle="In your portfolio"
          icon={Building2}
          accent="accent-blue"
        />
        <StatCard
          title="Occupied / Vacant"
          value={`${occupancy.occupied} / ${occupancy.vacant}`}
          subtitle={`${occupancyRate}% occupancy`}
          icon={DoorOpen}
          accent="accent-green"
        />
        <StatCard
          title="Monthly Income"
          value={formatRs(monthlyIncome)}
          subtitle={`From ${tenants.length} tenants`}
          icon={Wallet}
          accent="accent-orange"
        />
        <StatCard
          title="Pending Payments"
          value={payments.unpaid}
          subtitle={`${formatRs(payments.unpaidAmount)} to collect`}
          icon={CircleAlert}
          accent="accent-red"
        />
      </div>

      {/* Charts: desktop par line chart 2 columns, pie 1 column. Mobile par sab ek ke neeche ek */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <RevenueChart months={months} dark={dark} className="lg:col-span-2" />
        <OccupancyChart occupied={occupancy.occupied} vacant={occupancy.vacant} dark={dark} />
        <PaymentsChart months={months} dark={dark} className="lg:col-span-3" />
      </div>
    </div>
  );
}