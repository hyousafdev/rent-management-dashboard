// ─── Tenants Slice ────────────────────────────────────────────────────────────
import { createSlice, createSelector } from '@reduxjs/toolkit';
import { MOCK_TENANTS } from '../../data/mockData';
import { genId, todayISO } from '../../utils/format';

const tenantsSlice = createSlice({
  name: 'tenants',
  initialState: { items: MOCK_TENANTS },
  reducers: {
    addTenant: {
      prepare: (data) => ({ payload: { ...data, id: genId('t'), addedAt: todayISO() } }),
      reducer(state, action) {
        state.items.push(action.payload);
      },
    },
    updateTenant(state, action) {
      const index = state.items.findIndex((t) => t.id === action.payload.id);
      if (index !== -1) state.items[index] = action.payload;
    },
    deleteTenant(state, action) {
      state.items = state.items.filter((t) => t.id !== action.payload);
    },
  },
});

export const { addTenant, updateTenant, deleteTenant } = tenantsSlice.actions;
export default tenantsSlice.reducer;

// ── Selectors ──
export const selectAllTenants = (state) => state.tenants.items;

// Total monthly income = saare tenants ka rent
export const selectMonthlyIncome = createSelector([selectAllTenants], (items) =>
  items.reduce((sum, t) => sum + t.rentAmount, 0)
);