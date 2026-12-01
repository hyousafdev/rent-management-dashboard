// ─── DataTable ────────────────────────────────────────────────────────────────
// Sirf dikhane wala (presentational) component. Data pipeline useDataTable hook karta hai:
// Raw Data -> Search -> Filter -> Sort -> Paginate. Yahan sirf final slice aati hai.
import { memo } from 'react';
import { ChevronUp, ChevronDown, ChevronsUpDown, ChevronLeft, ChevronRight, SearchX } from 'lucide-react';

// Fixed widths (random nahi), taake skeleton stable rahe
const SKELETON_WIDTHS = ['70%', '55%', '85%', '60%', '75%'];

// Page numbers with ellipsis: [1, '…', 4, 5, 6, '…', 12]
function getPageNumbers(page, total) {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);

  const visible = [...new Set([1, total, page - 1, page, page + 1])]
    .filter((p) => p >= 1 && p <= total)
    .sort((a, b) => a - b);

  const result = [];
  visible.forEach((p, i) => {
    if (i > 0 && p - visible[i - 1] > 1) result.push('…');
    result.push(p);
  });
  return result;
}

// ── Sort arrow ──
const SortIcon = memo(function SortIcon({ active, dir }) {
  if (!active) return <ChevronsUpDown size={13} className="opacity-40" />;
  return dir === 'asc' ? (
    <ChevronUp size={13} className="text-brand-500" />
  ) : (
    <ChevronDown size={13} className="text-brand-500" />
  );
});

// ── Loading rows ──
const SkeletonRows = memo(function SkeletonRows({ cols, rows = 5 }) {
  return Array.from({ length: rows }).map((_, r) => (
    <tr key={r}>
      {Array.from({ length: cols }).map((__, c) => (
        <td key={c} className="td">
          <div className="skeleton h-4" style={{ width: SKELETON_WIDTHS[(r + c) % SKELETON_WIDTHS.length] }} />
        </td>
      ))}
    </tr>
  ));
});

// ── Empty state ──
const EmptyState = memo(function EmptyState({ cols, message }) {
  return (
    <tr>
      <td colSpan={cols}>
        <div className="flex flex-col items-center justify-center py-16 text-surface-400 dark:text-surface-500">
          <SearchX size={40} className="mb-3 opacity-40" />
          <p className="text-sm font-medium">{message}</p>
          <p className="text-xs mt-1 opacity-70">Try changing your search or filters</p>
        </div>
      </td>
    </tr>
  );
});

// ── Pagination bar ──
const Pagination = memo(function Pagination({
  page,
  totalPages,
  onPage,
  startEntry,
  endEntry,
  totalItems,
  pageSize,
  onPageSize,
}) {
  return (
    <div className="flex flex-col lg:flex-row items-center justify-between gap-3 px-4 py-3 border-t border-surface-100 dark:border-surface-700">
      {/* Left: page size + "Showing 1–10 of 120 entries" */}
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-surface-500 dark:text-surface-400">
        <label className="flex items-center gap-2">
          Rows
          <select
            value={pageSize}
            onChange={(e) => onPageSize(e.target.value)}
            className="input w-auto py-1.5 px-2 text-xs"
          >
            {[10, 15, 20].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>
        <span className="font-data">
          Showing {startEntry}–{endEntry} of {totalItems} entries
        </span>
      </div>

      {/* Right: Prev / numbers / Next */}
      <div className="flex items-center gap-1">
        <button onClick={() => onPage(page - 1)} disabled={page === 1} className="btn-icon" aria-label="Previous page">
          <ChevronLeft size={16} />
        </button>

        {/* Mobile: sirf "Page 1 of 3" */}
        <span className="sm:hidden px-2 text-xs font-data text-surface-500">
          Page {page} of {totalPages}
        </span>

        {/* Tablet/Desktop: page numbers */}
        <div className="hidden sm:flex items-center gap-1">
          {getPageNumbers(page, totalPages).map((p, i) =>
            p === '…' ? (
              <span key={`dots-${i}`} className="px-1 text-surface-400 select-none">
                …
              </span>
            ) : (
              <button
                key={p}
                onClick={() => onPage(p)}
                aria-current={p === page ? 'page' : undefined}
                className={`w-8 h-8 rounded-lg text-xs font-medium transition-colors ${
                  p === page
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'text-surface-600 dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-700'
                }`}
              >
                {p}
              </button>
            )
          )}
        </div>

        <button
          onClick={() => onPage(page + 1)}
          disabled={page === totalPages}
          className="btn-icon"
          aria-label="Next page"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
});

/**
 * Props:
 *  columns:  [{ key, label, sortable?, width?, render?(row) }]
 *  data:     paginated rows (useDataTable ka `data`)
 *  sortKey, sortDir, onSort(key)
 *  page, totalPages, onPage(n), startEntry, endEntry, totalItems, pageSize, onPageSize(n)
 *  toolbar:  search/filter JSX (optional)
 *  loading:  skeleton rows dikhao
 *  emptyMessage, rowKey
 */
function DataTable({
  columns,
  data,
  sortKey,
  sortDir,
  onSort,
  page,
  totalPages,
  onPage,
  startEntry,
  endEntry,
  totalItems,
  pageSize,
  onPageSize,
  toolbar,
  loading = false,
  emptyMessage = 'No records found',
  rowKey = 'id',
}) {
  return (
    <div className="card overflow-hidden">
      {toolbar && <div className="p-4 border-b border-surface-100 dark:border-surface-700">{toolbar}</div>}

      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr>
              {columns.map((col) => {
                const isActive = sortKey === col.key;
                return (
                  <th
                    key={col.key}
                    scope="col"
                    className={col.sortable ? 'th-sortable' : 'th'}
                    style={col.width ? { width: col.width } : undefined}
                    onClick={col.sortable ? () => onSort(col.key) : undefined}
                    aria-sort={isActive ? (sortDir === 'asc' ? 'ascending' : 'descending') : undefined}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      {col.label}
                      {col.sortable && <SortIcon active={isActive} dir={sortDir} />}
                    </span>
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <SkeletonRows cols={columns.length} />
            ) : data.length === 0 ? (
              <EmptyState cols={columns.length} message={emptyMessage} />
            ) : (
              data.map((row) => (
                <tr key={row[rowKey]} className="tr-hover transition-colors">
                  {columns.map((col) => (
                    <td key={col.key} className="td">
                      {col.render ? col.render(row) : (row[col.key] ?? '—')}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {!loading && totalItems > 0 && (
        <Pagination
          page={page}
          totalPages={totalPages}
          onPage={onPage}
          startEntry={startEntry}
          endEntry={endEntry}
          totalItems={totalItems}
          pageSize={pageSize}
          onPageSize={onPageSize}
        />
      )}
    </div>
  );
}

export default memo(DataTable);