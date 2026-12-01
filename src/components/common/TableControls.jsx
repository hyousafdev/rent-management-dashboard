// ─── TableControls ────────────────────────────────────────────────────────────
// Table ke upar search box aur filter dropdown (sab pages mein reuse honge).
import { memo } from 'react';
import { Search } from 'lucide-react';

export const SearchInput = memo(function SearchInput({ value, onChange, placeholder = 'Search…' }) {
  return (
    <div className="relative flex-1 min-w-0">
      <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400 pointer-events-none" />
      <input
        type="search"
        className="input pl-9"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={placeholder}
      />
    </div>
  );
});

// options: [{ value, label }]. Pehla "All" option allLabel se banta hai (value = '')
export const FilterSelect = memo(function FilterSelect({ value, onChange, options, allLabel = 'All' }) {
  return (
    <select
      className="input w-full sm:w-44"
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      aria-label={allLabel}
    >
      <option value="">{allLabel}</option>
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
});

// Toolbar ka wrapper: mobile par column, desktop par row
export const TableToolbar = memo(function TableToolbar({ children }) {
  return <div className="flex flex-col sm:flex-row gap-3">{children}</div>;
});