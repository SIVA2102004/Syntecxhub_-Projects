import React, { useState, useRef, useEffect, useCallback, memo } from 'react';
import { CATEGORIES } from '../../utils/helpers';
import './ExpenseForm.css';

const EMPTY_FORM = {
  title: '',
  amount: '',
  category: 'Food',
  date: new Date().toISOString().split('T')[0],
};

/**
 * Modal form for adding or editing an expense.
 * Uses useRef to auto-focus the title field and focus invalid fields.
 */
const ExpenseForm = memo(({ onSubmit, editExpense, onClose }) => {
  const [form, setForm] = useState(editExpense || EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const titleRef = useRef(null);
  const amountRef = useRef(null);

  // Auto-focus title on mount (useRef)
  useEffect(() => {
    if (titleRef.current) titleRef.current.focus();
  }, []);

  // Populate form when editing
  useEffect(() => {
    if (editExpense) {
      setForm(editExpense);
    }
  }, [editExpense]);

  const validate = useCallback(() => {
    const errs = {};
    if (!form.title.trim()) {
      errs.title = 'Title is required';
      titleRef.current?.focus(); // Focus invalid field (useRef)
    } else if (form.title.trim().length < 2) {
      errs.title = 'Title must be at least 2 characters';
      titleRef.current?.focus();
    }
    if (!form.amount || isNaN(form.amount) || parseFloat(form.amount) <= 0) {
      errs.amount = 'Enter a valid positive amount';
      if (!errs.title) amountRef.current?.focus(); // Focus invalid field
    }
    if (!form.date) {
      errs.date = 'Date is required';
    }
    return errs;
  }, [form]);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  }, [errors]);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    onSubmit(form);
    onClose();
  }, [form, validate, onSubmit, onClose]);

  const handleReset = useCallback(() => {
    setForm(EMPTY_FORM);
    setErrors({});
    titleRef.current?.focus(); // Reset and re-focus (useRef)
  }, []);

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="Expense form">
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-group">
            <span className="modal-icon">{editExpense ? '✏️' : '➕'}</span>
            <h2 className="modal-title">{editExpense ? 'Edit Expense' : 'Add New Expense'}</h2>
          </div>
          <button className="modal-close btn btn-icon" onClick={onClose} aria-label="Close form">✕</button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="expense-form">
          {/* Title */}
          <div className="form-group">
            <label className="form-label" htmlFor="expense-title">Expense Title</label>
            <input
              id="expense-title"
              ref={titleRef}
              className={`form-control ${errors.title ? 'error' : ''}`}
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. Grocery Shopping"
              maxLength={80}
              autoComplete="off"
            />
            {errors.title && <span className="form-error">{errors.title}</span>}
          </div>

          {/* Amount */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="expense-amount">Amount (₹)</label>
              <input
                id="expense-amount"
                ref={amountRef}
                className={`form-control ${errors.amount ? 'error' : ''}`}
                type="number"
                name="amount"
                value={form.amount}
                onChange={handleChange}
                placeholder="0.00"
                min="0.01"
                step="0.01"
              />
              {errors.amount && <span className="form-error">{errors.amount}</span>}
            </div>

            {/* Date */}
            <div className="form-group">
              <label className="form-label" htmlFor="expense-date">Date</label>
              <input
                id="expense-date"
                className={`form-control ${errors.date ? 'error' : ''}`}
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                max={new Date().toISOString().split('T')[0]}
              />
              {errors.date && <span className="form-error">{errors.date}</span>}
            </div>
          </div>

          {/* Category */}
          <div className="form-group">
            <label className="form-label">Category</label>
            <div className="category-grid">
              {Object.entries(CATEGORIES).map(([cat, { icon, color }]) => (
                <button
                  key={cat}
                  type="button"
                  className={`category-chip ${form.category === cat ? 'active' : ''}`}
                  style={form.category === cat ? { borderColor: color, background: `${color}22`, color } : {}}
                  onClick={() => setForm((prev) => ({ ...prev, category: cat }))}
                >
                  <span>{icon}</span> {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={handleReset}>
              🔄 Reset
            </button>
            <div className="form-actions-right">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" id="expense-submit-btn">
                {editExpense ? '✅ Update' : '➕ Add Expense'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
});

ExpenseForm.displayName = 'ExpenseForm';
export default ExpenseForm;
