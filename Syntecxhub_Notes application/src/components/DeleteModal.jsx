import React from 'react';
import { FiAlertTriangle } from 'react-icons/fi';

/**
 * DeleteModal Component
 * 
 * A Bootstrap-styled confirmation modal shown before permanently deleting a note.
 * Displays the note's title and provides Cancel / Delete actions.
 * 
 * @param {boolean}  show      - Controls modal visibility
 * @param {function} onClose   - Callback to close (cancel) the modal
 * @param {function} onConfirm - Callback to confirm deletion
 * @param {string}   noteTitle - Title of the note being deleted (shown in the body)
 */
const DeleteModal = ({ show, onClose, onConfirm, noteTitle }) => {
  return (
    <>
      {/* Backdrop overlay — only rendered when modal is visible */}
      {show && <div className="modal-backdrop fade show" />}

      {/* Modal dialog */}
      <div
        className={`modal delete-modal ${show ? 'd-block' : ''}`}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="deleteModalTitle"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">

            {/* Header */}
            <div className="modal-header">
              <h5 className="modal-title d-flex align-items-center gap-2" id="deleteModalTitle">
                <FiAlertTriangle style={{ color: 'var(--danger)' }} />
                Delete Note
              </h5>
              <button
                type="button"
                className="btn-close"
                onClick={onClose}
                aria-label="Close"
              />
            </div>

            {/* Body */}
            <div className="modal-body">
              <p>
                Are you sure you want to delete &ldquo;{noteTitle}&rdquo;? This action cannot be undone.
              </p>
            </div>

            {/* Footer */}
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary-custom"
                onClick={onClose}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={onConfirm}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DeleteModal;
