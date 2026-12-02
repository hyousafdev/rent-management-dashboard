// ─── PropertyPerformance ──────────────────────────────────────────────────────
// Har property: collected rent, expenses, net aur collection rate.
// Wahi reusable DataTable + useDataTable (search, sort, pagination).
import { memo, useMemo } from 'react';
import DataTable from '../../components/common/DataTable';
import { SearchInput, TableToolbar } from '../../components/common/TableControls';
import { useDataTable } from '../../hooks/useDataTable';
import { formatRs } from '../../utils/format';

// Pipeline function component ke BAHAR (stable reference)
const searchFn = (item, query) => item.address.toLowerCase().includes(query);

function PropertyPerformance({ rows, generalExpenses }) {
  const table = useDataTable(rows, {
    searchFn,
    defaultSort: 'net',
    defaultDir: 'desc', // sab se zyada net wali property pehle
    pageSize: 10,
  });

  const columns = useMemo(
    () => [
      {
        key: 'address',
        label: 'Property',
        sortable: true,
        render: (r) => <span className="font-medium text-surface-800 dark:text-surface-100">{r.address}</span>,
      },
      {
        key: 'collected',
        label: 'Collected',
        sortable: true,
        width: '150px',
        render: (r) => <span className="font-data whitespace-nowrap">{formatRs(r.collected)}</span>,
      },
      {
        key: 'expenses',
        label: 'Expenses',
        sortable: true,
        width: '140px',
        render: (r) => (
          <span className="font-data whitespace-nowrap text-surface-500 dark:text-surface-400">
            {formatRs(r.expenses)}
          </span>
        ),
      },
      {
        key: 'net',
        label: 'Net',
        sortable: true,
        width: '150px',
        render: (r) => (
          <span
            className={`font-data whitespace-nowrap font-semibold ${
              r.net >= 0 ? 'text-success dark:text-emerald-400' : 'text-danger'
            }`}
          >
            {formatRs(r.net)}
          </span>
        ),
      },
      {
        key: 'rate',
        label: 'Collection',
        sortable: true,
        width: '150px',
        render: (r) => (
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-16 overflow-hidden rounded-full bg-surface-100 dark:bg-surface-700">
              <div className="h-full rounded-full bg-brand-500" style={{ width: `${r.rate}%` }} />
            </div>
            <span className="font-data text-xs">{r.rate}%</span>
          </div>
        ),
      },
    ],
    []
  );

  return (
    <section>
      <div className="mb-3">
        <h3 className="text-sm font-semibold text-surface-800 dark:text-surface-100">Property Performance</h3>
        <p className="mt-0.5 text-xs text-surface-400 dark:text-surface-500">
          Net = rent collected minus expenses of that property
        </p>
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
        emptyMessage="No property data found"
        toolbar={
          <TableToolbar>
            <SearchInput value={table.search} onChange={table.handleSearch} placeholder="Search property…" />
          </TableToolbar>
        }
      />

      <p className="mt-3 text-xs text-surface-400 dark:text-surface-500">
        General expenses not linked to any property ({formatRs(generalExpenses)}) are not included in the table above.
      </p>
    </section>
  );
}

export default memo(PropertyPerformance);