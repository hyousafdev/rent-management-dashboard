// ─── Expense options ──────────────────────────────────────────────────────────
// Form aur filters dono yahin se options lete hain.
import { EXPENSE_CATEGORIES } from '../../data/mockData';

// Dropdown options: [{ value: 'Maintenance', label: 'Maintenance' }, ...]
export const CATEGORY_OPTIONS = EXPENSE_CATEGORIES.map((c) => ({ value: c, label: c }));

// Har category ka badge colour
export const CATEGORY_BADGE = {
  Maintenance: 'badge-info',
  Electricity: 'badge-warning',
  Water: 'badge-info',
  Repairs: 'badge-danger',
  Security: 'badge-neutral',
  Cleaning: 'badge-success',
  Insurance: 'badge-neutral',
  Other: 'badge-neutral',
};