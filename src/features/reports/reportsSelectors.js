// ─── Reports selectors ────────────────────────────────────────────────────────
// Reports page ki saari calculations. createSelector memoize karta hai,
// yani data badle tabhi dobara calculate hota hai.
import { createSelector } from '@reduxjs/toolkit';
import { selectAllPayments, selectMonthlyCollection } from '../payments/paymentsSlice';
import { selectAllExpenses } from '../expenses/expensesSlice';
import { selectAllProperties } from '../properties/propertiesSlice';

// "2026-06" -> "Jun" (UTC use kiya taake timezone ki wajah se mahina na badle)
const monthShort = (key) =>
  new Date(`${key}-01`).toLocaleDateString('en-GB', { month: 'short', timeZone: 'UTC' });

// ── Overall totals: revenue, expenses, profit, margin ──
export const selectReportTotals = createSelector([selectAllPayments, selectAllExpenses], (payments, expenses) => {
  // Revenue = jo payments wasool ho chuki hain (paid + paid late)
  const income = payments.filter((p) => p.status !== 'unpaid').reduce((sum, p) => sum + p.amount, 0);
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const profit = income - totalExpenses;

  return {
    income,
    expenses: totalExpenses,
    profit,
    margin: income ? Math.round((profit / income) * 100) : 0,
  };
});

// ── Mahine ke hisaab se: income, expenses, profit ──
export const selectMonthlyProfit = createSelector(
  [selectMonthlyCollection, selectAllExpenses],
  (collection, expenses) => {
    const months = {};

    // Pehle payments wale mahine (collected = income)
    collection.forEach((m) => {
      months[m.key] = { key: m.key, shortLabel: m.shortLabel, income: m.collected, expenses: 0 };
    });

    // Phir expenses jod do (kisi naye mahine ka expense ho to wo mahina bhi ban jata hai)
    expenses.forEach((e) => {
      const key = e.date.slice(0, 7); // "2026-06"
      if (!months[key]) months[key] = { key, shortLabel: monthShort(key), income: 0, expenses: 0 };
      months[key].expenses += e.amount;
    });

    return Object.values(months)
      .sort((a, b) => a.key.localeCompare(b.key))
      .map((m) => ({ ...m, profit: m.income - m.expenses }));
  }
);

// ── Top 5 tenants (jis ne sab se zyada rent diya) ──
export const selectTopTenants = createSelector([selectAllPayments], (payments) => {
  const tenants = {};

  payments.forEach((p) => {
    if (!tenants[p.tenantId]) {
      tenants[p.tenantId] = { id: p.tenantId, name: p.tenantName, collected: 0, paidCount: 0, totalCount: 0 };
    }
    const tenant = tenants[p.tenantId];
    tenant.totalCount += 1;
    if (p.status !== 'unpaid') {
      tenant.collected += p.amount;
      tenant.paidCount += 1;
    }
  });

  return Object.values(tenants)
    .sort((a, b) => b.collected - a.collected)
    .slice(0, 5);
});

// ── Property performance: collected, expenses, net, collection rate ──
export const selectPropertyPerformance = createSelector(
  [selectAllProperties, selectAllPayments, selectAllExpenses],
  (properties, payments, expenses) => {
    const rows = Object.fromEntries(
      properties.map((p) => [p.id, { id: p.id, address: p.address, collected: 0, expected: 0, expenses: 0 }])
    );

    payments.forEach((p) => {
      const row = rows[p.propertyId];
      if (!row) return; // property delete ho chuki ho to skip
      row.expected += p.amount;
      if (p.status !== 'unpaid') row.collected += p.amount;
    });

    expenses.forEach((e) => {
      const row = e.propertyId ? rows[e.propertyId] : null;
      if (row) row.expenses += e.amount;
    });

    return Object.values(rows)
      .filter((r) => r.expected > 0 || r.expenses > 0) // jis property ka koi record nahi, wo na dikhao
      .map((r) => ({
        ...r,
        net: r.collected - r.expenses,
        rate: r.expected ? Math.round((r.collected / r.expected) * 100) : 0,
      }));
  }
);

// ── Wo expenses jo kisi property se linked nahi (security, insurance, tax...) ──
export const selectGeneralExpenses = createSelector([selectAllExpenses], (expenses) =>
  expenses.filter((e) => !e.propertyId).reduce((sum, e) => sum + e.amount, 0)
);