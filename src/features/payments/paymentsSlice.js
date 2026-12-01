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