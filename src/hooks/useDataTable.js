// ─── useDataTable Hook ────────────────────────────────────────────────────────
// Har table ka pipeline: Raw Data -> Search -> Filter -> Sort -> Paginate
//
// IMPORTANT: searchFn aur filterFn ko component ke BAHAR define karo (ya useCallback mein),
// warna har render par naya function banega aur useMemo ka fayda khatam ho jayega.
import { useState, useMemo, useCallback } from 'react';

/**
 * @param {Array}    data
 * @param {Object}   options
 * @param {Function} options.searchFn    (item, lowercaseQuery) => boolean
 * @param {Function} options.filterFn    (item, activeFilters)  => boolean
 * @param {string}   options.defaultSort default sort column key
 * @param {string}   options.defaultDir  'asc' | 'desc'
 * @param {number}   options.pageSize    10 | 15 | 20
 */
export function useDataTable(
  data,
  { searchFn, filterFn, defaultSort = '', defaultDir = 'asc', pageSize: initialSize = 10 } = {}
) {
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState({ key: defaultSort, dir: defaultDir }); // ek hi state object
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialSize);

  // ── 1. Search ──
  const searched = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query || !searchFn) return data;
    return data.filter((item) => searchFn(item, query));
  }, [data, search, searchFn]);

  // ── 2. Filter ── (khali values ignore hoti hain)
  const filtered = useMemo(() => {
    if (!filterFn) return searched;
    const active = Object.fromEntries(
      Object.entries(filters).filter(([, value]) => value !== '' && value != null)
    );
    if (Object.keys(active).length === 0) return searched;
    return searched.filter((item) => filterFn(item, active));
  }, [searched, filters, filterFn]);

  // ── 3. Sort ──
  const sorted = useMemo(() => {
    if (!sort.key) return filtered;
    const direction = sort.dir === 'asc' ? 1 : -1;

    return [...filtered].sort((a, b) => {
      const first = a[sort.key];
      const second = b[sort.key];

      // Numbers
      if (typeof first === 'number' && typeof second === 'number') {
        return (first - second) * direction;
      }
      // Strings (ISO dates bhi yahin sahi sort hoti hain)
      return String(first ?? '').localeCompare(String(second ?? ''), undefined, { numeric: true }) * direction;
    });
  }, [filtered, sort]);

  // ── 4. Paginate (final slice) ──
  const totalItems = sorted.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const currentPage = Math.min(page, totalPages); // data kam ho jaye to page automatically adjust

  const paginated = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return sorted.slice(start, start + pageSize);
  }, [sorted, currentPage, pageSize]);

  // ── Handlers (useCallback: stable reference) ──
  const handleSearch = useCallback((value) => {
    setSearch(value);
    setPage(1);
  }, []);

  const handleFilter = useCallback((key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(1);
  }, []);

  // Same column dobara click = asc/desc toggle, nayi column = asc
  const handleSort = useCallback((key) => {
    setSort((prev) =>
      prev.key === key
        ? { key, dir: prev.dir === 'asc' ? 'desc' : 'asc' }
        : { key, dir: 'asc' }
    );
  }, []);

  const handlePageSize = useCallback((size) => {
    setPageSize(Number(size));
    setPage(1);
  }, []);

  // "Showing 1–10 of 120 entries" ke liye
  const startEntry = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endEntry = Math.min(currentPage * pageSize, totalItems);

  return {
    data: paginated,
    totalItems,
    totalPages,
    startEntry,
    endEntry,
    search,
    filters,
    sortKey: sort.key,
    sortDir: sort.dir,
    page: currentPage,
    pageSize,
    handleSearch,
    handleFilter,
    handleSort,
    setPage,
    handlePageSize,
  };
}