// Temporary component: Tailwind, custom colors aur dark mode check karne ke liye
import { useState } from 'react';

export default function App() {
  const [dark, setDark] = useState(false);

  // html tag par "dark" class toggle karta hai
  const toggleDark = () => {
    document.documentElement.classList.toggle('dark', !dark);
    setDark(!dark);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-sm rounded-2xl bg-white dark:bg-surface-800 shadow-card p-6 text-center animate-slide-up">
        <h1 className="text-2xl font-bold text-brand-600 dark:text-brand-300">
          Rent<span className="text-brand-400">Flow</span>
        </h1>
        <p className="mt-2 text-sm text-surface-500 dark:text-surface-400">
          Vite + React + Tailwind setup working ✅
        </p>
        <button
          onClick={toggleDark}
          className="mt-5 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium transition-colors"
        >
          {dark ? 'Switch to Light' : 'Switch to Dark'}
        </button>
      </div>
    </div>
  );
}