import { AlertTriangle } from 'lucide-react';
import Modal from '@/components/common/Modal';

export default function ConfirmDialog({
  title = 'Are you sure?',
  message,
  confirmLabel = 'Confirm',
  isDangerous = true,
  isSubmitting = false,
  onConfirm,
  onCancel,
}) {
  return (
    <Modal title={title} onClose={onCancel} maxWidth="max-w-sm">
      <div className="flex gap-3">
        <div
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
            isDangerous
              ? 'bg-red-50 text-red-500 dark:bg-red-900/20 dark:text-red-300'
              : 'bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-300'
          }`}
        >
          <AlertTriangle className="h-4.5 w-4.5" />
        </div>
        <p className="text-sm text-neutral-600 dark:text-neutral-300">{message}</p>
      </div>

      <div className="mt-6 flex justify-end gap-2">
        <button type="button" className="btn btn-ghost" onClick={onCancel} disabled={isSubmitting}>
          Cancel
        </button>
        <button
          type="button"
          className={`btn ${isDangerous ? 'bg-red-600 text-white hover:bg-red-700' : 'btn-primary'}`}
          onClick={onConfirm}
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Please wait…' : confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
