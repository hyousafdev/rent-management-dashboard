// ─── Navbar ───────────────────────────────────────────────────────────────────
// Page ka title, mobile hamburger aur dark/light toggle.
import { memo, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Menu, Moon, Sun } from 'lucide-react';
import { NAV_ITEMS } from '../../app/navigation';
import { selectDarkMode, toggleDarkMode, toggleSidebar } from '../../features/ui/uiSlice';

function Navbar() {
  const dispatch = useDispatch();
  const dark = useSelector(selectDarkMode);
  const { pathname } = useLocation();

  // Current route ka label (na mile to app ka naam)
  const title = NAV_ITEMS.find((item) => item.path === pathname)?.label ?? 'RentFlow';

  const handleMenu = useCallback(() => dispatch(toggleSidebar()), [dispatch]);
  const handleTheme = useCallback(() => dispatch(toggleDarkMode()), [dispatch]);

  return (
    <header className="sticky top-0 z-20 flex h-[var(--navbar-height)] shrink-0 items-center gap-3 border-b border-surface-100 bg-white px-4 md:px-6 dark:border-surface-700/60 dark:bg-surface-900">
      {/* Hamburger: sirf mobile/tablet par */}
      <button onClick={handleMenu} className="btn-icon lg:hidden" aria-label="Open menu">
        <Menu size={20} />
      </button>

      <h1 className="flex-1 truncate text-base font-semibold text-surface-900 dark:text-white">{title}</h1>

      <button
        onClick={handleTheme}
        className="btn-icon"
        aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        {dark ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      <div
        className="accent-blue flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white"
        aria-hidden="true"
      >
        A
      </div>
    </header>
  );
}

export default memo(Navbar);