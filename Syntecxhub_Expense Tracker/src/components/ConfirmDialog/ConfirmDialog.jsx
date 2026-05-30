import React, { memo } from 'react';
import './ConfirmDialog.css';

/**
 * Confirmation dialog for destructive actions like deleting an expense.
 */
const ConfirmDialog = memo(({ onConfirm, onCancel }) => {
  return (
    <div className="modal-overlay confirm-overlay" onClick={onCancel} role="alertdialog" aria-modal="true">
      <div className="confirm-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="confirm-icon">🗑️</div>
        <h3 className="confirm-title">Delete Expense?</h3>
        <p className="confirm-message">
          This action cannot be undone. The expense will be permanently removed.
        </p>
        <div className="confirm-actions">
          <button className="btn btn-secondary" onClick={onCancel} id="confirm-cancel-btn">
            Cancel
          </button>
          <button className="btn btn-danger" onClick={onConfirm} id="confirm-delete-btn">
            🗑️ Delete
          </button>
        </div>
      </div>
    </div>
  );
});

ConfirmDialog.displayName = 'ConfirmDialog';
export default ConfirmDialog;
