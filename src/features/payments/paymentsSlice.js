// ─── Payments Slice ───────────────────────────────────────────────────────────
import { createSlice, createSelector } from '@reduxjs/toolkit';
import { MOCK_PAYMENTS } from '../../data/mockData';
import { todayISO } from '../../utils/format';

const paymentsSlice = createSlice({
  name: 'payments',
  initialState: { items: MOCK_PAYMENTS },
  reducers: {
    // Unpaid -> Paid (aaj ki date), Paid/Late -> Unpaid
    togglePaymentStatus: {
      // prepare: aaj ki date action ke saath aati hai
      prepare: (id) => ({ payload: { id, today: todayISO() } }),
      reducer(state, action) {
        const { id, today } = action.payload;
        const payment = state.items.find((p) => p.id === id);
        if (!payment) return;

        if (payment.status === 'unpaid') {
          payment.paidDate = today;
          payment.status = today > payment.dueDate ? 'late' : 'paid';
        } else {
          payment.paidDate = null;
          payment.status = 'unpaid';
        }
      },
    },
    deletePayment(state, action) {
      state.items = state.items.filter((p) => p.id !== action.payload);
    },
  },
});

export const { togglePaymentStatus, deletePayment } = paymentsSlice.actions;
export default paymentsSlice.reducer;

// ── Selectors ──
export const selectAllPayments = (state) => state.payments.items;

// Paid / late / unpaid ka summary
export const selectPaymentSummary = createSelector([selectAllPayments], (items) => {
  const unpaid = items.filter((p) => p.status === 'unpaid');
  return {
    paid: items.filter((p) => p.status === 'paid').length,
    late: items.filter((p) => p.status === 'late').length,
    unpaid: unpaid.length,
    unpaidAmount: unpaid.reduce((sum, p) => sum + p.amount, 0),
  };
});

// Mahine ke hisaab se: expected (kitna wasool hona tha) aur collected (kitna hua)
// Dashboard ke line chart aur bar chart dono isi se chalte hain.
// Natija: [{ key: '2026-06', shortLabel: 'Jun', expected, collected, paidCount, unpaidCount }, ...]
export const selectMonthlyCollection = createSelector([selectAllPayments], (items) => {
  const months = {};

  items.forEach((p) => {
    if (!months[p.monthKey]) {
      months[p.monthKey] = {
        key: p.monthKey,
        label: p.month,
        shortLabel: p.month.split(' ')[0], // "Jun 2026" -> "Jun"
        expected: 0,
        collected: 0,
        paidCount: 0,
        unpaidCount: 0,
      };
    }

    const month = months[p.monthKey];
    month.expected += p.amount;

    if (p.status === 'unpaid') {
      month.unpaidCount += 1;
    } else {
      // paid aur late dono wasool ho chuki hain
      month.collected += p.amount;
      month.paidCount += 1;
    }
  });

  // Purane mahine pehle
  return Object.values(months).sort((a, b) => a.key.localeCompare(b.key));
});