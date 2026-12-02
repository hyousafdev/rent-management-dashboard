// ─── Storage helpers ──────────────────────────────────────────────────────────
// Tenants, properties, payments aur expenses ko localStorage mein save/load karta hai.
// (Dark mode ki choice alag key "darkMode" mein hai, wo uiSlice sambhalta hai.)

// Key mein version hai. Agar mock data ya data ki shakal kabhi badle to "v2" kar do,
// taake purana saved data naye code ke saath na takraye.
const STORAGE_KEY = 'rentflow-data-v1';

// Jo slices save honge
export const DATA_KEYS = ['tenants', 'properties', 'payments', 'expenses'];

// Saved data padho. Kuch na mile ya data kharab ho to undefined (app mock data se shuru hogi).
export const loadSavedState = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return undefined;

    const parsed = JSON.parse(raw);
    const state = {};

    for (const key of DATA_KEYS) {
      // Har slice mein { items: [...] } hona chahiye, warna poora saved data ignore
      if (!Array.isArray(parsed?.[key]?.items)) return undefined;
      state[key] = { items: parsed[key].items };
    }

    return state;
  } catch {
    // JSON toota hua hai ya localStorage block hai
    return undefined;
  }
};

// Redux state se sirf data wale slices save karo
export const saveState = (state) => {
  try {
    const data = Object.fromEntries(DATA_KEYS.map((key) => [key, { items: state[key].items }]));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Storage full hai ya private mode: app chalti rahe, bas save nahi hoga
  }
};

// Saved data hata do (Reset demo data ke liye)
export const clearSavedState = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
};