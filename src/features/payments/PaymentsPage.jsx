// ─── Payments Page ────────────────────────────────────────────────────────────
// Payment history + Mark paid/unpaid
// Pipeline: Search (tenant) -> Filter (status, month) -> Sort -> Paginate
import { useMemo, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { CircleCheck, CircleAlert, Clock, Wallet } from 'lucide-react';
import DataTable from '../../components/common/DataTable';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import { SearchInput, FilterSelect, TableToolbar } from '../../components/common/TableControls';
import { useDataTable } from '../../hooks/useDataTable';
import { selectAllPayments, selectPaymentSummary, togglePaymentStatus } from './paymentsSlice';
import { PAYMENT_MONTHS } from '../../data/mockData';
import { formatRs, formatDate, todayISO } from '../../utils/format';

// ── Filter options ──
const STATUS_OPTIONS = [
  { value: 'paid', label: 'Paid' },
  { value: 'late', label: 'Paid late' },
  { value: 'unpaid', label: 'Unpaid' },
];

// Month dropdown: value = "2026-06", label = "Jun 2026"
const MONTH_OPTIONS = PAYMENT_MONTHS.map(({ key, label }) => ({ value: key, label }));

// ── Pipeline functions: component ke BAHAR (stable reference) ──
const searchFn = (item, query) => item.tenantName.toLowerCase().includes(query);

const filterFn = (item, filters) => {
  if (filters.status && item.status !== filters.status) return false;
  if (filters.month && item.monthKey !== filters.month) return false;
  return true;
};

// ── Helper: 2 ISO dates ke darmiyan din ──
const MS_PER_DAY = 86400000;
const daysBetween = (from, to) => Math.max(0, Math.round((Date.parse(to) - Date.parse(from)) / MS_PER_DAY));

// ── Status cell: badge + din ──
// paid   -> "Paid"
// late   -> "Paid late" + kitne din late
// unpaid -> "Overdue" + kitne din (due date guzar chuki ho), warna "Pending"
function StatusCell({ payment, today }) {
  if (payment.status === 'paid') {
    return <span className="badge-success">Paid</span>;
  }

  if (payment.status === 'late') {
    return (
      <div className="flex flex-col items-start gap-0.5">
        <span className="badge-warning">Paid late</span>
        <span className="text-[11px] text-surface-400">{daysBetween(payment.dueDate, payment.paidDate)} days late</span>
      </div>
    );
  }

  const overdueDays = daysBetween(payment.dueDate, today);
  return overdueDays > 0 ? (
    <div className="flex flex-col items-start gap-0.5">
      <span className="badge-danger">Overdue</span>
      <span className="text-[11px] text-surface-400">{overdueDays} days</span>
    </div>
  ) : (
    <span className="badge-info">Pending</span>
  );
}

export default function PaymentsPage() {
  const dispatch = useDispatch();
  const payments = useSelector(selectAllPayments);
  const summary = useSelector(selectPaymentSummary);

  // Aaj ki date ek hi dafa (overdue din nikalne ke liye)
  const today = useMemo(() => todayISO(), []);

  // Raw -> Search -> Filter -> Sort -> Paginate
  const table = useDataTable(payments, {
    searchFn,
    filterFn,
    defaultSort: 'dueDate',
    defaultDir: 'desc', // nayi due date pehle
    pageSize: 10,
  });

  // Ab tak jitni rakam wasool ho chuki (paid + late)
  const collectedAmount = useMemo(
    () => payments.filter((p) => p.status !== 'unpaid').reduce((sum, p) => sum + p.amount, 0),
    [payments]
  );

  const handleToggle = useCallback((id) => dispatch(togglePaymentStatus(id)), [dispatch]);

  // ── Columns ──
  const columns = useMemo(
    () => [
      {
        key: 'tenantName',
        label: 'Tenant',
        sortable: true,
        render: (r) => (
          <span className="whitespace-nowrap font-medium text-surface-800 dark:text-surface-100">{r.tenantName}</span>
        ),
      },
      {
        // Sort monthKey ("2026-06") par hota hai taake mahine sahi tarteeb mein aayein
        key: 'monthKey',
        label: 'Month',
        sortable: true,
        width: '120px',
        render: (r) => <span className="whitespace-nowrap">{r.month}</span>,
      },
      {
        key: 'amount',
        label: 'Amount',
        sortable: true,
        width: '140px',
        render: (r) => <span className="font-data whitespace-nowrap font-semibold">{formatRs(r.amount)}</span>,
      },
      {
        key: 'dueDate',
        label: 'Due Date',
        sortable: true,
        width: '130px',
        render: (r) => <span className="whitespace-nowrap text-sm">{formatDate(r.dueDate)}</span>,
      },
      {
        key: 'paidDate',
        label: 'Paid On',
        width: '130px',
        render: (r) => (
          <span className="whitespace-nowrap text-sm text-surface-500 dark:text-surface-400">
            {formatDate(r.paidDate)}
          </span>
        ),
      },
      {
        key: 'status',
        label: 'Status',
        width: '130px',
        render: (r) => <StatusCell payment={r} today={today} />,
      },
      {
        key: '_action',
        label: '',
        width: '130px',
        render: (r) =>
          r.status === 'unpaid' ? (
            <button onClick={() => handleToggle(r.id)} className="btn-primary btn-sm whitespace-nowrap">
              Mark Paid
            </button>
          ) : (
            <button onClick={() => handleToggle(r.id)} className="btn-secondary btn-sm whitespace-nowrap">
              Mark Unpaid
            </button>
          ),
      },
    ],
    [today, handleToggle]
  );

  const collectedCount = summary.paid + summary.late;

  return (
    <div className="page-wrapper">
      <PageHeader title="Payments" subtitle={`${payments.length} payment records`} />

      {/* Summary cards */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Collected"
          value={collectedCount}
          subtitle={`${summary.paid} on time · ${summary.late} paid late`}
          icon={CircleCheck}
          accent="accent-green"
        />
        <StatCard
          title="Unpaid"
          value={summary.unpaid}
          subtitle="Payments not received"
          icon={CircleAlert}
          accent="accent-red"
        />
        <StatCard
          title="Pending Amount"
          value={formatRs(summary.unpaidAmount)}
          subtitle="Still to collect"
          icon={Clock}
          accent="accent-orange"
        />
        <StatCard
          title="Collected Amount"
          value={formatRs(collectedAmount)}
          subtitle="Received so far"
          icon={Wallet}
          accent="accent-blue"
        />
      </div>

      <DataTable
        columns={columns}
        data={table.data}
        sortKey={table.sortKey}
        sortDir={table.sortDir}
        onSort={table.handleSort}
        page={table.page}
        totalPages={table.totalPages}
        onPage={table.setPage}
        startEntry={table.startEntry}
        endEntry={table.endEntry}
        totalItems={table.totalItems}
        pageSize={table.pageSize}
        onPageSize={table.handlePageSize}
        emptyMessage="No payments found"
        toolbar={
          <TableToolbar>
            <SearchInput value={table.search} onChange={table.handleSearch} placeholder="Search tenant name…" />
            <FilterSelect
              value={table.filters.status}
              onChange={(v) => table.handleFilter('status', v)}
              options={STATUS_OPTIONS}
              allLabel="All Status"
            />
            <FilterSelect
              value={table.filters.month}
              onChange={(v) => table.handleFilter('month', v)}
              options={MONTH_OPTIONS}
              allLabel="All Months"
            />
          </TableToolbar>
        }
      />
    </div>
  );
}