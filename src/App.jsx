// Temporary: Redux store, selectors aur dark mode check karne ke liye
import { useDispatch, useSelector } from 'react-redux';
import { toggleDarkMode, selectDarkMode } from './features/ui/uiSlice';
import { selectOccupancy } from './features/properties/propertiesSlice';
import { selectMonthlyIncome } from './features/tenants/tenantsSlice';
import { selectPaymentSummary } from './features/payments/paymentsSlice';
import { selectTotalExpenses } from './features/expenses/expensesSlice';
import { formatRs } from './utils/format';

export default function App() {
  const dispatch = useDispatch();
  const dark = useSelector(selectDarkMode);
  const occupancy = useSelector(selectOccupancy);
  const income = useSelector(selectMonthlyIncome);
  const payments = useSelector(selectPaymentSummary);
  const expenses = useSelector(selectTotalExpenses);

  const rows = [
    ['Total Properties', occupancy.total],
    ['Occupied / Vacant', `${occupancy.occupied} / ${occupancy.vacant}`],
    ['Monthly Income', formatRs(income)],
    ['Pending Payments', `${payments.unpaid} (${formatRs(payments.unpaidAmount)})`],
    ['Total Expenses', formatRs(expenses)],
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-2xl bg-white dark:bg-surface-800 shadow-card p-6">
        <h1 className="text-2xl font-bold text-brand-600 dark:text-brand-300">
          Rent<span className="text-brand-400">Flow</span> · Redux check
        </h1>

        <ul className="mt-4 divide-y divide-surface-100 dark:divide-surface-700 text-sm">
          {rows.map(([label, value]) => (
            <li key={label} className="flex justify-between py-2">
              <span className="text-surface-500 dark:text-surface-400">{label}</span>
              <span className="font-mono font-medium">{value}</span>
            </li>
          ))}
        </ul>

        <button
          onClick={() => dispatch(toggleDarkMode())}
          className="mt-5 w-full px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium transition-colors"
        >
          {dark ? 'Switch to Light' : 'Switch to Dark'}
        </button>
      </div>
    </div>
  );
}