// ─── Properties Page ──────────────────────────────────────────────────────────
// CRUD + Search -> Filter -> Sort -> Paginate
import { useState, useMemo, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import PageHeader from '../../components/common/PageHeader';
import { SearchInput, FilterSelect, TableToolbar } from '../../components/common/TableControls';
import PropertyForm from './PropertyForm';
import { useDataTable } from '../../hooks/useDataTable';
import {
  selectAllProperties,
  addProperty,
  updateProperty,
  deleteProperty,
} from './propertiesSlice';
import { TYPE_OPTIONS, STATUS_OPTIONS, RENT_RANGE_OPTIONS, matchesRentRange } from './propertyOptions';
import { formatRs, formatDate, capitalize } from '../../utils/format';

// ── Pipeline functions: component ke BAHAR (stable reference, useMemo kaam karta rahe) ──
const searchFn = (item, query) =>
  item.address.toLowerCase().includes(query) || item.type.toLowerCase().includes(query);

const filterFn = (item, filters) => {
  if (filters.status && item.status !== filters.status) return false;
  if (filters.type && item.type !== filters.type) return false;
  if (filters.rentRange && !matchesRentRange(item.rent, filters.rentRange)) return false;
  return true;
};

const TYPE_BADGE = { house: 'badge-info', flat: 'badge-warning', shop: 'badge-success' };

export default function PropertiesPage() {
  const dispatch = useDispatch();
  const properties = useSelector(selectAllProperties);

  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null); // null = add mode
  const [deleteId, setDeleteId] = useState(null);

  // Raw -> Search -> Filter -> Sort -> Paginate
  const table = useDataTable(properties, {
    searchFn,
    filterFn,
    defaultSort: 'rent',
    defaultDir: 'desc',
    pageSize: 10,
  });

  // Type ke hisaab se count (upar chips ke liye)
  const typeCounts = useMemo(
    () =>
      TYPE_OPTIONS.map((opt) => ({
        ...opt,
        count: properties.filter((p) => p.type === opt.value).length,
      })),
    [properties]
  );

  // ── Handlers ──
  const openAdd = useCallback(() => {
    setEditItem(null);
    setModalOpen(true);
  }, []);

  const openEdit = useCallback((property) => {
    setEditItem(property);
    setModalOpen(true);
  }, []);

  const closeModal = useCallback(() => setModalOpen(false), []);
  const closeConfirm = useCallback(() => setDeleteId(null), []);

  const handleSave = useCallback(
    (data) => {
      if (editItem) dispatch(updateProperty({ ...editItem, ...data }));
      else dispatch(addProperty(data));
      setModalOpen(false);
    },
    [dispatch, editItem]
  );

  const handleDelete = useCallback(() => {
    dispatch(deleteProperty(deleteId));
    setDeleteId(null);
  }, [dispatch, deleteId]);

  // ── Columns ──
  const columns = useMemo(
    () => [
      {
        key: 'type',
        label: 'Type',
        sortable: true,
        width: '110px',
        render: (r) => <span className={TYPE_BADGE[r.type] ?? 'badge-neutral'}>{capitalize(r.type)}</span>,
      },
      {
        key: 'address',
        label: 'Address',
        sortable: true,
        render: (r) => <span className="font-medium text-surface-800 dark:text-surface-100">{r.address}</span>,
      },
      {
        key: 'rent',
        label: 'Rent / Month',
        sortable: true,
        width: '150px',
        render: (r) => <span className="font-data whitespace-nowrap font-semibold">{formatRs(r.rent)}</span>,
      },
      {
        key: 'status',
        label: 'Status',
        sortable: true,
        width: '120px',
        render: (r) => (
          <span className={r.status === 'occupied' ? 'badge-success' : 'badge-warning'}>
            {capitalize(r.status)}
          </span>
        ),
      },
      {
        key: 'addedAt',
        label: 'Added',
        sortable: true,
        width: '130px',
        render: (r) => <span className="whitespace-nowrap text-xs text-surface-400">{formatDate(r.addedAt)}</span>,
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
              aria-label={`Edit ${r.address}`}
            >
              <Pencil size={15} />
            </button>
            <button
              onClick={() => setDeleteId(r.id)}
              className="btn-icon hover:text-danger"
              aria-label={`Delete ${r.address}`}
            >
              <Trash2 size={15} />
            </button>
          </div>
        ),
      },
    ],
    [openEdit]
  );

  return (
    <div className="page-wrapper">
      {/* Sticky header: scroll karne par bhi "Add Property" nazar aata rahe */}
      <PageHeader
        title="Properties"
        subtitle={`${properties.length} properties in your portfolio`}
        action={
          <button onClick={openAdd} className="btn-primary">
            <Plus size={16} /> Add Property
          </button>
        }
      />

      {/* Type ke hisaab se chips */}
      <div className="mb-5 flex flex-wrap gap-3">
        {typeCounts.map(({ value, label, count }) => (
          <div key={value} className="card flex items-center gap-2 px-4 py-2">
            <span className={TYPE_BADGE[value]}>{label}</span>
            <span className="font-data text-sm font-semibold text-surface-700 dark:text-surface-200">{count}</span>
          </div>
        ))}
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
        emptyMessage="No properties found"
        toolbar={
          <TableToolbar>
            <SearchInput value={table.search} onChange={table.handleSearch} placeholder="Search address or type…" />
            <FilterSelect
              value={table.filters.status}
              onChange={(v) => table.handleFilter('status', v)}
              options={STATUS_OPTIONS}
              allLabel="All Status"
            />
            <FilterSelect
              value={table.filters.type}
              onChange={(v) => table.handleFilter('type', v)}
              options={TYPE_OPTIONS}
              allLabel="All Types"
            />
            <FilterSelect
              value={table.filters.rentRange}
              onChange={(v) => table.handleFilter('rentRange', v)}
              options={RENT_RANGE_OPTIONS}
              allLabel="All Rents"
            />
          </TableToolbar>
        }
      />

      {/* Add / Edit modal */}
      <Modal isOpen={modalOpen} onClose={closeModal} title={editItem ? 'Edit Property' : 'Add Property'}>
        <PropertyForm
          initial={editItem ? { ...editItem, rent: String(editItem.rent) } : undefined}
          onSave={handleSave}
          onCancel={closeModal}
        />
      </Modal>

      {/* Delete confirmation */}
      <ConfirmDialog
        isOpen={Boolean(deleteId)}
        onClose={closeConfirm}
        onConfirm={handleDelete}
        title="Delete Property"
        message="Ye property permanently delete ho jayegi. Is action ko undo nahi kiya ja sakta."
      />
    </div>
  );
}