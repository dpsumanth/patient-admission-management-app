import { AlertCircle, CheckCircle2, X } from 'lucide-react';

export default function Toast({ toast, onDismiss }) {
  if (!toast) return null;

  const isError = toast.type === 'error';

  return (
    <div
      className={`toast ${isError ? 'toast--error' : 'toast--success'}`}
      role="status"
      aria-live="polite"
    >
      <div className="toast-content">
        {isError ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
        <span>{toast.message}</span>
      </div>
      <button
        type="button"
        className="toast-close"
        aria-label="Dismiss notification"
        onClick={onDismiss}
      >
        <X size={16} />
      </button>
    </div>
  );
}
