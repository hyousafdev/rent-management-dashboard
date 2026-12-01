// ─── UI Slice ─────────────────────────────────────────────────────────────────
// Dark mode aur mobile sidebar ki state. Reducer pure hai (DOM ka kaam store.js karta hai).
import { createSlice } from '@reduxjs/toolkit';

// Saved theme padho (localStorage block ho to crash na ho)
const readSavedTheme = () => {
  try {
    return localStorage.getItem('darkMode') === 'true';
  } catch {
    return false;
  }
};

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    darkMode: readSavedTheme(),
    sidebarOpen: false, // sirf mobile par use hota hai
  },
  reducers: {
    toggleDarkMode(state) {
      state.darkMode = !state.darkMode;
    },
    setSidebarOpen(state, action) {
      state.sidebarOpen = action.payload;
    },
    toggleSidebar(state) {
      state.sidebarOpen = !state.sidebarOpen;
    },
  },
});

export const { toggleDarkMode, setSidebarOpen, toggleSidebar } = uiSlice.actions;
export default uiSlice.reducer;

// Selectors
export const selectDarkMode = (state) => state.ui.darkMode;
export const selectSidebarOpen = (state) => state.ui.sidebarOpen;