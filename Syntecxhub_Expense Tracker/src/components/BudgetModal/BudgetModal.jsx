import React, { useState, useRef, useEffect, memo } from 'react';
import { formatCurrency } from '../../utils/helpers';
import './BudgetModal.css';

/**
 * Modal for setting / updating the monthly budget.
 * Auto-focuses the input using useRef.
 */
const BudgetModal = memo(({ currentBudget, onSave, onClose }) => {
  const [value, setValue] = useState(currentBudget > 0 ? String(currentBudget) : '');
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  // Auto-focus input (useRef)
  useEffect(() => {
    inputRef.current?.focus();
    inputRef.current?.select();
  }, []);

  const handleSave = () => {
    const num = parseFloat(value);
    if (!value || isNaN(num) || num <= 0) {
      setError('Please enter a valid positive budget amount');
      inputRef.current?.focus();
      return;
    }
    onSave(num);
    onClose();
  };

  const handleClear = () => {
    onSave(0);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="budget-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-group">
            <span className="modal-icon">🎯</span>
            <h2 className="modal-title">Monthly Budget</h2>
          </div>
          <button className="modal-close btn btn-icon" onClick={onClose}>✕</button>
        </div>

        <p className="budget-modal-sub">
          Set a spending limit for the current month. You'll get alerts at 80% and 100%.
        </p>

        {currentBudget > 0 && (
          <div className="budget-current">
            Current: <strong>{formatCurrency(currentBudget)}</strong>
          </div>
        )}

        <div className="form-group">
          <label className="form-label" htmlFor="budget-input">Budget Amount (₹)</label>
          <input
            id="budget-input"
            ref={inputRef}
            type="number"
            className={`form-control ${error ? 'error' : ''}`}
            placeholder="e.g. 20000"
            value={value}
            onChange={(e) => { setValue(e.target.value); setError(''); }}
            min="1"
            step="100"
            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
          />
          {error && <span className="form-error">{error}</span>}
        </div>

        <div className="budget-modal-actions">
          {currentBudget > 0 && (
            <button className="btn btn-danger btn-sm" onClick={handleClear}>
              Remove Budget
            </button>
          )}
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 10 }}>
            <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button className="btn btn-primary" onClick={handleSave} id="budget-save-btn">
              💾 Save Budget
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});

BudgetModal.displayName = 'BudgetModal';
export default BudgetModal;
