// ─── Sidebar ──────────────────────────────────────────────────────────────────
// Desktop (lg+): hamesha nazar aata hai.
// Mobile: hamburger se slide-in drawer, backdrop ya Escape se band.
// Neeche "Reset demo data" button: saved data hata kar original mock data wapas.
import { memo, useCallback, useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { RotateCcw, X, Zap } from 'lucide-react';
import { NAV_ITEMS } from '../../app/navigation';
import { clearSavedState } from '../../app/storage';
import { selectSidebarOpen, setSidebarOpen } from '../../features/ui/uiSlice';
import ConfirmDialog from '../common/ConfirmDialog';

function Sidebar() {
  const dispatch = useDispatch();
  const open = useSelector(selectSidebarOpen);
  const [resetOpen, setResetOpen] = useState(false);

  const close = useCallback(() => dispatch(setSidebarOpen(false)), [dispatch]);
  const closeReset = useCallback(() => setResetOpen(false), []);

  // Saved data saaf karo aur page reload: app wapas mock data se shuru hogi
  const handleReset = useCallback(() => {
    clearSavedState();
    window.location.reload();
  }, []);

  // Escape dabane par drawer band
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && close();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, close]);

  return (
    <>
      {/* Backdrop: sirf mobile par, jab drawer khula ho */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm animate-fade-in lg:hidden"
          onClick={close}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[var(--sidebar-width)] flex-col
          bg-white dark:bg-surface-900 border-r border-surface-100 dark:border-surface-700/60
          transition-transform duration-300 ease-out
          lg:static lg:translate-x-0
          ${open ? 'translate-x-0' : '-translate-x-full'}`}
      >
        {/* Brand */}
        <div className="flex h-[var(--navbar-height)] shrink-0 items-center justify-between px-5 border-b border-surface-100 dark:border-surface-700/60">
          <div className="flex items-center gap-2.5">
            <div className="accent-blue flex h-8 w-8 items-center justify-center rounded-xl shadow-sm">
              <Zap size={16} className="text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight text-surface-900 dark:text-white">
              Rent<span className="text-brand-500">Flow</span>
            </span>
          </div>

          {/* Close button: sirf mobile par */}
          <button onClick={close} className="btn-icon lg:hidden" aria-label="Close menu">
            <X size={18} />
          </button>
        </div>

        {/* Links */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Main navigation">
          <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-widest text-surface-400 dark:text-surface-500">
            Main Menu
          </p>

          {NAV_ITEMS.map(({ path, label, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'} // "/" sirf exact match par active ho
              onClick={close} // link dabane par mobile drawer band
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300'
                    : 'text-surface-600 hover:bg-surface-100 hover:text-surface-900 dark:text-surface-400 dark:hover:bg-surface-800 dark:hover:text-white'
                }`
              }
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="shrink-0 border-t border-surface-100 dark:border-surface-700/60 p-4">
          <div className="rounded-xl bg-brand-50 dark:bg-brand-950/40 p-3">
            <p className="text-xs font-semibold text-brand-700 dark:text-brand-300">RentFlow v1.0</p>
            <p className="mt-0.5 text-[10px] text-brand-500/80 dark:text-brand-400/70">Property Management Suite</p>
          </div>

          <button onClick={() => setResetOpen(true)} className="btn-secondary btn-sm mt-3 w-full">
            <RotateCcw size={13} /> Reset demo data
          </button>
        </div>
      </aside>

      {/* aside ke BAHAR: transform wale element ke andar fixed modal sahi jagah nahi dikhta */}
      <ConfirmDialog
        isOpen={resetOpen}
        onClose={closeReset}
        onConfirm={handleReset}
        title="Reset demo data"
        message="Tenants, properties, payments aur expenses original demo data par wapas aa jayenge. Aap ke add ya edit kiye hue saare records hat jayenge."
        confirmLabel="Reset"
      />
    </>
  );
}

export default memo(Sidebar);