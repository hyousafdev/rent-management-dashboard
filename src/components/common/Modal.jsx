// ─── Modal ────────────────────────────────────────────────────────────────────
// Escape key, backdrop click aur body scroll-lock support ke saath.
import { memo, useEffect, useId } from 'react';
import { X } from 'lucide-react';

const SIZES = {
  sm: 'max-w-md',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
  xl: 'max-w-4xl',
};

function Modal({ isOpen, onClose, title, children, size = 'md' }) {
  const titleId = useId();

  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden'; // peeche ka page scroll na ho

    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      {/* Backdrop: click karne par band */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fade-in" onClick={onClose} />

      {/* Panel: mobile par bottom sheet, desktop par center */}
      <div
        className={`relative w-full ${SIZES[size] ?? SIZES.md} bg-white dark:bg-surface-800
          rounded-t-2xl sm:rounded-2xl shadow-modal animate-scale-in max-h-[92vh] flex flex-col`}
      >
        <div className="flex items-center justify-between p-5 border-b border-surface-100 dark:border-surface-700 shrink-0">
          <h2 id={titleId} className="text-base font-semibold text-surface-900 dark:text-white">
            {title}
          </h2>
          <button onClick={onClose} className="btn-icon" aria-label="Close dialog">
            <X size={18} />
          </button>
        </div>

        <div className="overflow-y-auto p-5">{children}</div>
      </div>
    </div>
  );
}

export default memo(Modal);