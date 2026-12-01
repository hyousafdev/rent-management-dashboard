// ─── ConfirmDialog ────────────────────────────────────────────────────────────
// Delete jaise khatarnak kaam se pehle confirmation.
import { memo } from 'react';
import { AlertTriangle } from 'lucide-react';
import Modal from './Modal';

function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title = 'Confirm Action',
  message = 'Are you sure? This action cannot be undone.',
  confirmLabel = 'Delete',
}) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="sm">
      <div className="flex flex-col items-center text-center gap-4">
        <div className="w-12 h-12 rounded-full bg-danger-light dark:bg-red-900/30 flex items-center justify-center">
          <AlertTriangle size={22} className="text-danger" />
        </div>
        <p className="text-sm text-surface-600 dark:text-surface-300 text-balance">{message}</p>
        <div className="flex gap-3 w-full">
          <button onClick={onClose} className="btn-secondary flex-1">
            Cancel
          </button>
          <button onClick={onConfirm} className="btn-danger flex-1">
            {confirmLabel}
          </button>
        </div>
      </div>
    </Modal>
  );
}

export default memo(ConfirmDialog);