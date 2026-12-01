// ─── Property options ─────────────────────────────────────────────────────────
// Form aur filters dono yahin se options lete hain.

export const TYPE_OPTIONS = [
  { value: 'house', label: 'House' },
  { value: 'flat', label: 'Flat' },
  { value: 'shop', label: 'Shop' },
];

export const STATUS_OPTIONS = [
  { value: 'occupied', label: 'Occupied' },
  { value: 'vacant', label: 'Vacant' },
];

// Rent range filter
export const RENT_RANGE_OPTIONS = [
  { value: 'low', label: 'Under Rs. 40,000' },
  { value: 'mid', label: 'Rs. 40,000 – 70,000' },
  { value: 'high', label: 'Over Rs. 70,000' },
];

// Rent kis range mein aata hai (filter function use karega)
export const matchesRentRange = (rent, range) => {
  if (range === 'low') return rent < 40000;
  if (range === 'mid') return rent >= 40000 && rent <= 70000;
  if (range === 'high') return rent > 70000;
  return true;
};