// ─── Redux Store ──────────────────────────────────────────────────────────────
import { configureStore } from '@reduxjs/toolkit';
import tenantsReducer from '../features/tenants/tenantsSlice';
import propertiesReducer from '../features/properties/propertiesSlice';
import paymentsReducer from '../features/payments/paymentsSlice';
import expensesReducer from '../features/expenses/expensesSlice';
import uiReducer from '../features/ui/uiSlice';

export const store = configureStore({
  reducer: {
    tenants: tenantsReducer,
    properties: propertiesReducer,
    payments: paymentsReducer,
    expenses: expensesReducer,
    ui: uiReducer,
  },
});

// ── Theme sync ──
// Dark mode ki "dark" class html tag par lagti/hatti hai aur choice localStorage mein save hoti hai.
// (Reducer pure rakhne ke liye ye kaam yahan hota hai.)
const applyTheme = (isDark) => {
  document.documentElement.classList.toggle('dark', isDark);
  try {
    localStorage.setItem('darkMode', String(isDark));
  } catch {
    /* localStorage available nahi, ignore */
  }
};

let currentDark = store.getState().ui.darkMode;
applyTheme(currentDark); // pehli dafa load par

store.subscribe(() => {
  const nextDark = store.getState().ui.darkMode;
  if (nextDark !== currentDark) {
    currentDark = nextDark;
    applyTheme(nextDark);
  }
});

export default store;