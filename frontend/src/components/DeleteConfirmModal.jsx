import { useEffect } from 'react';
import { AlertTriangle, X } from 'lucide-react';

export default function DeleteConfirmModal({
  patient,
  deleting,
  onCancel,
  onConfirm,
}) {
  useEffect(() => {
    if (!patient) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !deleting) {
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [patient, deleting, onCancel]);

  if (!patient) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !deleting) onCancel();
      }}
    >
      <div className="modal-card modal-card--sm">
        <div className="modal-header">
          <div className="delete-title-wrap">
            <span className="danger-icon-badge" aria-hidden="true">
              <AlertTriangle size={20} />
            </span>
            <h2 id="delete-modal-title">Delete Patient Record</h2>
          </div>
          <button
            type="button"
            className="icon-close-btn"
            aria-label="Close confirmation"
            onClick={onCancel}
            disabled={deleting}
          >
            <X size={20} />
          </button>
        </div>

        <div className="delete-body">
          <p>
            Are you sure you want to permanently delete the record for{' '}
            <strong>{patient.name}</strong> ({patient.department}, {patient.ward})?
          </p>
          <p className="delete-warning">This action cannot be undone.</p>
        </div>

        <div className="modal-footer">
          <button
            type="button"
            className="btn btn-outline"
            onClick={onCancel}
            disabled={deleting}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => onConfirm(patient.id)}
            disabled={deleting}
          >
            {deleting ? 'Deleting...' : 'Delete Patient'}
          </button>
        </div>
      </div>
    </div>
  );
}
