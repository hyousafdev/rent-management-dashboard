// ─── Expenses Slice ───────────────────────────────────────────────────────────
import { createSlice, createSelector } from '@reduxjs/toolkit';
import { MOCK_EXPENSES } from '../../data/mockData';
import { genId } from '../../utils/format';

const expensesSlice = createSlice({
  name: 'expenses',
  initialState: { items: MOCK_EXPENSES },
  reducers: {
    addExpense: {
      prepare: (data) => ({ payload: { ...data, id: genId('e') } }),
      reducer(state, action) {
        state.items.push(action.payload);
      },
    },
    updateExpense(state, action) {
      const index = state.items.findIndex((e) => e.id === action.payload.id);
      if (index !== -1) state.items[index] = action.payload;
    },
    deleteExpense(state, action) {
      state.items = state.items.filter((e) => e.id !== action.payload);
    },
  },
});

export const { addExpense, updateExpense, deleteExpense } = expensesSlice.actions;
export default expensesSlice.reducer;

// ── Selectors ──
export const selectAllExpenses = (state) => state.expenses.items;

export const selectTotalExpenses = createSelector([selectAllExpenses], (items) =>
  items.reduce((sum, e) => sum + e.amount, 0)
);