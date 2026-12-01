// ─── Helper functions ────────────────────────────────────────────────────────

/** Number ko "Rs. 55,000" format mein dikhata hai */
export const formatRs = (amount) => `Rs. ${Number(amount || 0).toLocaleString('en-PK')}`;

/** ISO date ("2026-11-05") ko "5 Nov 2026" banata hai */
export const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

/** Aaj ki date ISO format mein (YYYY-MM-DD) */
export const todayISO = () => new Date().toISOString().split('T')[0];

/** Pehla letter capital: "house" -> "House" */
export const capitalize = (str) => (str ? str.charAt(0).toUpperCase() + str.slice(1) : '');

/** Unique id banata hai (slices ke prepare callbacks mein use hoga) */
export const genId = (prefix = 'id') =>
  `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;