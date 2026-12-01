// Temporary demo: Step 4 ke components test karne ke liye
import { useState, useMemo, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Building2, Moon, Sun, Trash2, Plus } from 'lucide-react';
import DataTable from './components/common/DataTable';
import Modal from './components/common/Modal';
import ConfirmDialog from './components/common/ConfirmDialog';
import StatCard from './components/common/StatCard';
import FormField from './components/common/FormField';
import { SearchInput, FilterSelect, TableToolbar } from './components/common/TableControls';
import { useDataTable } from './hooks/useDataTable';
import { toggleDarkMode, selectDarkMode } from './features/ui/uiSlice';
import { selectAllProperties, selectOccupancy, deleteProperty } from './features/properties/propertiesSlice';
import { formatRs, capitalize } from './utils/format';

// Pipeline functions component ke BAHAR (stable reference)
const searchFn = (item, q) => item.address.toLowerCase().includes(q) || item.type.toLowerCase().includes(q);
const filterFn = (item, f) => (!f.status || item.status === f.status) && (!f.type || item.type === f.type);

const STATUS_OPTIONS = [
  { value: 'occupied', label: 'Occupied' },
  { value: 'vacant', label: 'Vacant' },
];
const TYPE_OPTIONS = [
  { value: 'house', label: 'House' },
  { value: 'flat', label: 'Flat' },
  { value: 'shop', label: 'Shop' },
];

export default function App() {
  const dispatch = useDispatch();
  const dark = useSelector(selectDarkMode);
  const properties = useSelector(selectAllProperties);
  const occupancy = useSelector(selectOccupancy);

  const [modalOpen, setModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [demoType, setDemoType] = useState('house');

  const table = useDataTable(properties, { searchFn, filterFn, defaultSort: 'rent', pageSize: 10 });

  const columns = useMemo(
    () => [
      {
        key: 'type',
        label: 'Type',
        sortable: true,
        render: (r) => <span className="badge-info">{capitalize(r.type)}</span>,
      },
      { key: 'address', label: 'Address', sortable: true },
      {
        key: 'rent',
        label: 'Rent / Month',
        sortable: true,
        render: (r) => <span className="font-data font-semibold">{formatRs(r.rent)}</span>,
      },
      {
        key: 'status',
        label: 'Status',
        sortable: true,
        render: (r) => (
          <span className={r.status === 'occupied' ? 'badge-success' : 'badge-warning'}>{capitalize(r.status)}</span>
        ),
      },
      {
        key: '_actions',
        label: '',
        width: '60px',
        render: (r) => (
          <button onClick={() => setDeleteId(r.id)} className="btn-icon hover:text-danger" aria-label="Delete">
            <Trash2 size={15} />
          </button>
        ),
      },
    ],
    []
  );

  const closeModal = useCallback(() => setModalOpen(false), []);
  const closeConfirm = useCallback(() => setDeleteId(null), []);
  const confirmDelete = useCallback(() => {
    dispatch(deleteProperty(deleteId));
    setDeleteId(null);
  }, [dispatch, deleteId]);

  return (
    <div className="page-wrapper max-w-6xl mx-auto">
      <div className="page-header">
        <div>
          <h1 className="page-title">
            Rent<span className="text-brand-500">Flow</span> · Components check
          </h1>
          <p className="page-subtitle">Step 4 demo: DataTable, Modal, ConfirmDialog, StatCard</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setModalOpen(true)} className="btn-primary">
            <Plus size={16} /> Open Modal
          </button>
          <button onClick={() => dispatch(toggleDarkMode())} className="btn-secondary" aria-label="Toggle theme">
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <StatCard title="Total Properties" value={occupancy.total} subtitle="In portfolio" icon={Building2} />
        <StatCard
          title="Occupied / Vacant"
          value={`${occupancy.occupied} / ${occupancy.vacant}`}
          subtitle="Current status"
          icon={Building2}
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
          </TableToolbar>
        }
      />

      <Modal isOpen={modalOpen} onClose={closeModal} title="Demo Modal">
        <div className="space-y-4">
          <FormField
            label="Property Type"
            name="type"
            as="select"
            value={demoType}
            onChange={(e) => setDemoType(e.target.value)}
            options={TYPE_OPTIONS}
          />
          <button onClick={closeModal} className="btn-primary w-full">
            Close
          </button>
        </div>
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deleteId)}
        onClose={closeConfirm}
        onConfirm={confirmDelete}
        title="Delete Property"
        message="Ye property permanently delete ho jayegi."
      />
    </div>
  );
}