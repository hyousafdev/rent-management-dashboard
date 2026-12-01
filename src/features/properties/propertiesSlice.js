// ─── Properties Slice ─────────────────────────────────────────────────────────
import { createSlice, createSelector } from '@reduxjs/toolkit';
import { MOCK_PROPERTIES } from '../../data/mockData';
import { genId, todayISO } from '../../utils/format';

const propertiesSlice = createSlice({
  name: 'properties',
  initialState: { items: MOCK_PROPERTIES },
  reducers: {
    addProperty: {
      // prepare: id aur date yahan banti hai, taake reducer pure rahe
      prepare: (data) => ({ payload: { ...data, id: genId('p'), addedAt: todayISO() } }),
      reducer(state, action) {
        state.items.push(action.payload);
      },
    },
    updateProperty(state, action) {
      const index = state.items.findIndex((p) => p.id === action.payload.id);
      if (index !== -1) state.items[index] = action.payload;
    },
    deleteProperty(state, action) {
      state.items = state.items.filter((p) => p.id !== action.payload);
    },
  },
});

export const { addProperty, updateProperty, deleteProperty } = propertiesSlice.actions;
export default propertiesSlice.reducer;

// ── Selectors ──
export const selectAllProperties = (state) => state.properties.items;

// Occupied / vacant count (memoized: items badlein tabhi dobara calculate hoga)
export const selectOccupancy = createSelector([selectAllProperties], (items) => {
  const occupied = items.filter((p) => p.status === 'occupied').length;
  return { total: items.length, occupied, vacant: items.length - occupied };
});