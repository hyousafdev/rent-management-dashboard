// ─── Tenants Page ─────────────────────────────────────────────────────────────
// CRUD + Search (name/phone/CNIC) -> Filter (property, rent range) -> Sort -> Paginate
import { useState, useMemo, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import PageHeader from '../../components/common/PageHeader';
import { SearchInput, FilterSelect, TableToolbar } from '../../components/common/TableControls';
import TenantForm from './TenantForm';
import { useDataTable } from '../../hooks/useDataTable';
import { selectAllTenants, addTenant, updateTenant, deleteTenant } from './tenantsSlice';
import { selectAllProperties } from '../properties/propertiesSlice';
import { RENT_RANGE_OPTIONS, matchesRentRange } from '../properties/propertyOptions';
import { formatRs, formatDate } from '../../utils/format';

// ── Pipeline functions: component ke BAHAR (stable reference) ──

// Dashes hata kar compare karte hain, taake "35202" ya "352021234" dono mil jayein
const stripDashes = (text) => text.replace(/-/g, '');

const searchFn = (item, query) => {
  const digits = stripDashes(query);
  return (
    item.name.toLowerCase().includes(query) ||
    (digits.length > 0 && stripDashes(item.phone).includes(digits)) ||
    (digits.length > 0 && stripDashes(item.cnic).includes(digits))
  );
};

const filterFn = (item, filters) => {
  if (filters.propertyId && item.propertyId !== filters.propertyId) return false;
  if (filters.rentRange && !matchesRentRange(item.rentAmount, filters.rentRange)) return false;
  return true;
};

export default function TenantsPage() {
  const dispatch = useDispatch();
  const tenants = useSelector(selectAllTenants);
  const properties = useSelector(selectAllProperties);

  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null); // null = add mode
  const [deleteId, setDeleteId] = useState(null);

  // Raw -> Search -> Filter -> Sort -> Paginate
  const table = useDataTable(tenants, {
    searchFn,
    filterFn,
    defaultSort: 'name',
    pageSize: 10,
  });

  // propertyId -> address (table mein dikhane ke liye)
  const propertyMap = useMemo(() => Object.fromEntries(properties.map((p) => [p.id, p.address])), [properties]);

  // Property filter dropdown ke options
  const propertyFilterOptions = useMemo(
    () => properties.map((p) => ({ value: p.id, label: p.address })),
    [properties]
  );

  // Upar wale summary chips
  const summary = useMemo(() => {
    const totalRent = tenants.reduce((sum, t) => sum + t.rentAmount, 0);
    const totalAdvance = tenants.reduce((sum, t) => sum + t.advance, 0);
    return {
      averageRent: tenants.length ? Math.round(totalRent / tenants.length) : 0,
      totalAdvance,
    };
  }, [tenants]);

  // ── Handlers ──
  const openAdd = useCallback(() => {
    setEditItem(null);
    setModalOpen(true);
  }, []);

  const openEdit = useCallback((tenant) => {
    setEditItem(tenant);
    setModalOpen(true);
  }, []);

  const closeModal = useCallback(() => setModalOpen(false), []);
  const closeConfirm = useCallback(() => setDeleteId(null), []);

  const handleSave = useCallback(
    (data) => {
      if (editItem) dispatch(updateTenant({ ...editItem, ...data }));
      else dispatch(addTenant(data));
      setModalOpen(false);
    },
    [dispatch, editItem]
  );

  const handleDelete = useCallback(() => {
    dispatch(deleteTenant(deleteId));
    setDeleteId(null);
  }, [dispatch, deleteId]);

  // ── Columns ──
  const columns = useMemo(
    () => [
      {
        key: 'name',
        label: 'Tenant',
        sortable: true,
        render: (r) => (
          // whitespace-nowrap: naam aur CNIC beech mein se na tootein
          <div className="whitespace-nowrap">
            <p className="font-medium text-surface-800 dark:text-surface-100">{r.name}</p>
            <p className="font-data text-xs text-surface-400">{r.cnic}</p>
          </div>
        ),
      },
      {
        key: 'phone',
        label: 'Phone',
        render: (r) => <span className="font-data whitespace-nowrap text-sm">{r.phone}</span>,
      },
      {
        key: 'propertyId',
        label: 'Property',
        render: (r) =>
          r.propertyId ? (
            <span className="block max-w-[220px] truncate text-sm" title={propertyMap[r.propertyId]}>
              {propertyMap[r.propertyId] ?? <span className="text-surface-400">Property removed</span>}
            </span>
          ) : (
            <span className="text-surface-400">Not assigned</span>
          ),
      },
      {
        key: 'rentAmount',
        label: 'Rent / Month',
        sortable: true,
        width: '150px',
        render: (r) => <span className="font-data whitespace-nowrap font-semibold">{formatRs(r.rentAmount)}</span>,
      },
      {
        key: 'advance',
        label: 'Advance',
        sortable: true,
        width: '140px',
        render: (r) => (
          <span className="font-data whitespace-nowrap text-surface-500 dark:text-surface-400">
            {formatRs(r.advance)}
          </span>
        ),
      },
      {
        key: 'addedAt',
        label: 'Date Added',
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
            <button onClick={() => openEdit(r)} className="btn-icon hover:text-brand-600" aria-label={`Edit ${r.name}`}>
              <Pencil size={15} />
            </button>
            <button
              onClick={() => setDeleteId(r.id)}
              className="btn-icon hover:text-danger"
              aria-label={`Delete ${r.name}`}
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
      {/* Sticky header: scroll karne par bhi "Add Tenant" nazar aata rahe */}
      <PageHeader
        title="Tenants"
        subtitle={`${tenants.length} tenants registered`}
        action={
          <button onClick={openAdd} className="btn-primary">
            <Plus size={16} /> Add Tenant
          </button>
        }
      />

      {/* Summary chips */}
      <div className="mb-5 flex flex-wrap gap-3">
        <div className="card px-4 py-2 text-sm">
          <span className="text-surface-500 dark:text-surface-400">Average rent: </span>
          <span className="font-data font-semibold">{formatRs(summary.averageRent)}</span>
        </div>
        <div className="card px-4 py-2 text-sm">
          <span className="text-surface-500 dark:text-surface-400">Total advance held: </span>
          <span className="font-data font-semibold">{formatRs(summary.totalAdvance)}</span>
        </div>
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
        emptyMessage="No tenants found"
        toolbar={
          <TableToolbar>
            <SearchInput
              value={table.search}
              onChange={table.handleSearch}
              placeholder="Search name, phone or CNIC…"
            />
            <FilterSelect
              value={table.filters.propertyId}
              onChange={(v) => table.handleFilter('propertyId', v)}
              options={propertyFilterOptions}
              allLabel="All Properties"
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
      <Modal isOpen={modalOpen} onClose={closeModal} title={editItem ? 'Edit Tenant' : 'Add Tenant'} size="lg">
        <TenantForm
          initial={
            editItem ? { ...editItem, rentAmount: String(editItem.rentAmount), advance: String(editItem.advance) } : undefined
          }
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
        title="Delete Tenant"
        message="Ye tenant ka record permanently delete ho jayega. Is action ko undo nahi kiya ja sakta."
      />
    </div>
  );
}