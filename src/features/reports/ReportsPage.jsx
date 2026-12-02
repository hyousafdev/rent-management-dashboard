// ─── Reports & Analytics Page ─────────────────────────────────────────────────
// Profit, revenue trend, top tenants, property performance.
import { useSelector } from 'react-redux';
import { TrendingUp, Receipt, PiggyBank, Percent } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import ProfitTrendChart from './ProfitTrendChart';
import TopTenants from './TopTenants';
import PropertyPerformance from './PropertyPerformance';
import {
  selectReportTotals,
  selectMonthlyProfit,
  selectTopTenants,
  selectPropertyPerformance,
  selectGeneralExpenses,
} from './reportsSelectors';
import { selectDarkMode } from '../ui/uiSlice';
import { formatRs } from '../../utils/format';

export default function ReportsPage() {
  const dark = useSelector(selectDarkMode); // charts ka theme isi se badalta hai
  const totals = useSelector(selectReportTotals);
  const months = useSelector(selectMonthlyProfit);
  const topTenants = useSelector(selectTopTenants);
  const propertyRows = useSelector(selectPropertyPerformance);
  const generalExpenses = useSelector(selectGeneralExpenses);

  return (
    <div className="page-wrapper">
      <PageHeader title="Reports & Analytics" subtitle="Profit, revenue trends and performance" />

      {/* Profit summary */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Revenue"
          value={formatRs(totals.income)}
          subtitle="Rent collected"
          icon={TrendingUp}
          accent="accent-green"
        />
        <StatCard
          title="Total Expenses"
          value={formatRs(totals.expenses)}
          subtitle="All recorded expenses"
          icon={Receipt}
          accent="accent-red"
        />
        <StatCard
          title="Net Profit"
          value={formatRs(totals.profit)}
          subtitle="Revenue minus expenses"
          icon={PiggyBank}
          accent="accent-blue"
        />
        <StatCard
          title="Profit Margin"
          value={`${totals.margin}%`}
          subtitle="Profit as % of revenue"
          icon={Percent}
          accent="accent-orange"
        />
      </div>

      {/* Trend chart (2 columns) + Top tenants (1 column). Mobile par ek ke neeche ek */}
      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <ProfitTrendChart months={months} dark={dark} className="lg:col-span-2" />
        <TopTenants tenants={topTenants} />
      </div>

      <PropertyPerformance rows={propertyRows} generalExpenses={generalExpenses} />
    </div>
  );
}