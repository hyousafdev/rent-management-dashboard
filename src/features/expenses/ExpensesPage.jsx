// ─── Expenses Page ────────────────────────────────────────────────────────────
// CRUD + Search (description) -> Filter (category, month) -> Sort (amount, date) -> Paginate
import { useState, useMemo, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Plus, Pencil, Trash2, Receipt, Tag, Calculator, ListOrdered } from 'lucide-react';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import { SearchInput, FilterSelect, TableToolbar } from '../../components/common/TableControls';
import ExpenseForm from './ExpenseForm';
import { CATEGORY_OPTIONS, CATEGORY_BADGE } from './expenseOptions';
import { useDataTable } from '../../hooks/useDataTable';
import {
  selectAllExpenses,
  selectTotalExpenses,
  addExpense,
  updateExpense,
  deleteExpense,
} from './expensesSlice';
import { selectAllProperties } from '../properties/propertiesSlice';
import { formatRs, formatDate } from '../../utils/format';

// ── Pipeline functions: component ke BAHAR (stable reference) ──
const searchFn = (item, query) =>
  item.description.toLowerCase().includes(query) || item.category.toLowerCase().includes(query);

const filterFn = (item, filters) => {
  if (filters.category && item.category !== filters.category) return false;
  if (filters.month && item.date.slice(0, 7) !== filters.month) return false; // "2026-06"
  return true;
};

// "2026-06" -> "Jun 2026" (UTC use kiya taake timezone ki wajah se mahina na badle)
const monthLabel = (key) =>
  new Date(`${key}-01`).toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });

export default function ExpensesPage() {
  const dispatch = useDispatch();
  const expenses = useSelector(selectAllExpenses);
  const properties = useSelector(selectAllProperties);
  const totalExpenses = useSelector(selectTotalExpenses);

  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null); // null = add mode
  const [deleteId, setDeleteId] = useState(null);

  // Raw -> Search -> Filter -> Sort -> Paginate
  const table = useDataTable(expenses, {
    searchFn,
    filterFn,
    defaultSort: 'date',
    defaultDir: 'desc', // nayi date pehle
    pageSize: 10,
  });

  // propertyId -> address
  const propertyMap = useMemo(() => Object.fromEntries(properties.map((p) => [p.id, p.address])), [properties]);

  // Month dropdown: data mein jitne mahine hain wohi (nayi se purani)
  const monthOptions = useMemo(() => {
    const keys = [...new Set(expenses.map((e) => e.date.slice(0, 7)))].sort().reverse();
    return keys.map((key) => ({ value: key, label: monthLabel(key) }));
  }, [expenses]);

  // Summary cards ke liye: sab se zyada kharch wali category aur average
  const stats = useMemo(() => {
    const byCategory = {};
    expenses.forEach((e) => {
      byCategory[e.category] = (byCategory[e.category] || 0) + e.amount;
    });
    const [topName, topAmount] = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0] ?? ['—', 0];
    return {
      topName,
      topAmount,
      average: expenses.length ? Math.round(totalExpenses / expenses.length) : 0,
    };
  }, [expenses, totalExpenses]);

  // ── Handlers ──
  const openAdd = useCallback(() => {
    setEditItem(null);
    setModalOpen(true);
  }, []);

  const openEdit = useCallback((expense) => {
    setEditItem(expense);
    setModalOpen(true);
  }, []);

  const closeModal = useCallback(() => setModalOpen(false), []);
  const closeConfirm = useCallback(() => setDeleteId(null), []);

  const handleSave = useCallback(
    (data) => {
      if (editItem) dispatch(updateExpense({ ...editItem, ...data }));
      else dispatch(addExpense(data));
      setModalOpen(false);
    },
    [dispatch, editItem]
  );

  const handleDelete = useCallback(() => {
    dispatch(deleteExpense(deleteId));
    setDeleteId(null);
  }, [dispatch, deleteId]);

  // ── Columns ──
  const columns = useMemo(
    () => [
      {
        key: 'date',
        label: 'Date',
        sortable: true,
        width: '130px',
        render: (r) => <span className="whitespace-nowrap text-sm">{formatDate(r.date)}</span>,
      },
      {
        key: 'category',
        label: 'Category',
        sortable: true,
        width: '140px',
        render: (r) => <span className={CATEGORY_BADGE[r.category] ?? 'badge-neutral'}>{r.category}</span>,
      },
      {
        key: 'description',
        label: 'Description',
        render: (r) => <span className="font-medium text-surface-800 dark:text-surface-100">{r.description}</span>,
      },
      {
        key: 'propertyId',
        label: 'Property',
        render: (r) =>
          r.propertyId ? (
            <span className="block max-w-[200px] truncate text-sm" title={propertyMap[r.propertyId]}>
              {propertyMap[r.propertyId] ?? <span className="text-surface-400">Property removed</span>}
            </span>
          ) : (
            <span className="text-surface-400">General</span>
          ),
      },
      {
        key: 'amount',
        label: 'Amount',
        sortable: true,
        width: '140px',
        render: (r) => <span className="font-data whitespace-nowrap font-semibold">{formatRs(r.amount)}</span>,
      },
      {
        key: '_actions',
        label: '',
        width: '90px',
        render: (r) => (
          <div className="flex gap-1">
            <button
              onClick={() => openEdit(r)}
              className="btn-icon hover:text-brand-600"
              aria-label={`Edit ${r.description}`}
            >
              <Pencil size={15} />
            </button>
            <button
              onClick={() => setDeleteId(r.id)}
              className="btn-icon hover:text-danger"
              aria-label={`Delete ${r.description}`}
            >
              <Trash2 size={15} />
            </button>
          </div>
        ),
      },
    ],
    [propertyMap, openEdit]
  );

  return (
    <div className="page-wrapper">
      {/* Sticky header: scroll karne par bhi "Add Expense" nazar aata rahe */}
      <PageHeader
        title="Expenses"
        subtitle={`${expenses.length} expense records`}
        action={
          <button onClick={openAdd} className="btn-primary">
            <Plus size={16} /> Add Expense
          </button>
        }
      />

      {/* Summary cards */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Expenses"
          value={formatRs(totalExpenses)}
          subtitle="All time"
          icon={Receipt}
          accent="accent-red"
        />
        <StatCard
          title="Records"
          value={expenses.length}
          subtitle="Expense entries"
          icon={ListOrdered}
          accent="accent-blue"
        />
        <StatCard
          title="Top Category"
          value={stats.topName}
          subtitle={formatRs(stats.topAmount)}
          icon={Tag}
          accent="accent-orange"
        />
        <StatCard
          title="Average Expense"
          value={formatRs(stats.average)}
          subtitle="Per entry"
          icon={Calculator}
          accent="accent-green"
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
        emptyMessage="No expenses found"
        toolbar={
          <TableToolbar>
            <SearchInput value={table.search} onChange={table.handleSearch} placeholder="Search description…" />
            <FilterSelect
              value={table.filters.category}
              onChange={(v) => table.handleFilter('category', v)}
              options={CATEGORY_OPTIONS}
              allLabel="All Categories"
            />
            <FilterSelect
              value={table.filters.month}
              onChange={(v) => table.handleFilter('month', v)}
              options={monthOptions}
              allLabel="All Months"
            />
          </TableToolbar>
        }
      />

      {/* Add / Edit modal */}
      <Modal isOpen={modalOpen} onClose={closeModal} title={editItem ? 'Edit Expense' : 'Add Expense'}>
        <ExpenseForm
          initial={editItem ? { ...editItem, amount: String(editItem.amount), propertyId: editItem.propertyId ?? '' } : undefined}
          properties={properties}
          onSave={handleSave}
          onCancel={closeModal}
        />
      </Modal>

      {/* Delete confirmation */}
      <ConfirmDialog
        isOpen={Boolean(deleteId)}
        onClose={closeConfirm}
        onConfirm={handleDelete}
        title="Delete Expense"
        message="Ye expense record permanently delete ho jayega. Is action ko undo nahi kiya ja sakta."
      />
    </div>
  );
}