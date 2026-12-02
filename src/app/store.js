// ─── Redux Store ──────────────────────────────────────────────────────────────
import { configureStore } from '@reduxjs/toolkit';
import tenantsReducer from '../features/tenants/tenantsSlice';
import propertiesReducer from '../features/properties/propertiesSlice';
import paymentsReducer from '../features/payments/paymentsSlice';
import expensesReducer from '../features/expenses/expensesSlice';
import uiReducer from '../features/ui/uiSlice';
import { DATA_KEYS, loadSavedState, saveState } from './storage';

export const store = configureStore({
  reducer: {
    tenants: tenantsReducer,
    properties: propertiesReducer,
    payments: paymentsReducer,
    expenses: expensesReducer,
    ui: uiReducer,
  },
  // Saved data ho to usse shuru karo. undefined ho to slices apne mock data se shuru hongi.
  preloadedState: loadSavedState(),
});

// ── Data persistence ──
// Jab bhi koi data slice badle (add / edit / delete / mark paid), poora data localStorage mein save.
// Immer sirf badli hui slice ka reference naya banata hai, is liye reference compare karna kaafi hai.
let lastItems = DATA_KEYS.map((key) => store.getState()[key].items);

store.subscribe(() => {
  const state = store.getState();
  const nextItems = DATA_KEYS.map((key) => state[key].items);

  if (nextItems.some((items, index) => items !== lastItems[index])) {
    lastItems = nextItems;
    saveState(state);
  }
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