import React, { memo, useCallback } from 'react';
import { CATEGORIES, formatCurrency, formatDate } from '../../utils/helpers';
import './ExpenseList.css';

/**
 * Individual expense card with edit and delete actions.
 */
const ExpenseCard = memo(({ expense, onEdit, onDeleteRequest }) => {
  const cat = CATEGORIES[expense.category] || CATEGORIES.Others;

  const handleEdit = useCallback(() => onEdit(expense), [expense, onEdit]);
  const handleDelete = useCallback(() => onDeleteRequest(expense.id), [expense.id, onDeleteRequest]);

  return (
    <div className="expense-card" id={`expense-${expense.id}`}>
      {/* Category icon bubble */}
      <div className="expense-card-icon" style={{ background: cat.bg }}>
        <span style={{ fontSize: '1.5rem' }}>{cat.icon}</span>
      </div>

      {/* Main info */}
      <div className="expense-card-info">
        <h3 className="expense-title">{expense.title}</h3>
        <div className="expense-meta">
          <span className="expense-badge" style={{ background: cat.bg, color: cat.color }}>
            {cat.icon} {expense.category}
          </span>
          <span className="expense-date">📅 {formatDate(expense.date)}</span>
        </div>
      </div>

      {/* Amount */}
      <div className="expense-amount">{formatCurrency(expense.amount)}</div>

      {/* Actions */}
      <div className="expense-actions">
        <button
          className="btn btn-icon btn-edit"
          onClick={handleEdit}
          title="Edit expense"
          aria-label={`Edit ${expense.title}`}
        >
          ✏️
        </button>
        <button
          className="btn btn-icon btn-delete"
          onClick={handleDelete}
          title="Delete expense"
          aria-label={`Delete ${expense.title}`}
        >
          🗑️
        </button>
      </div>
    </div>
  );
});
ExpenseCard.displayName = 'ExpenseCard';

/**
 * Empty state shown when no expenses match the current filters.
 */
const EmptyState = memo(({ hasFilters }) => (
  <div className="empty-state">
    <div className="empty-state-emoji">{hasFilters ? '🔍' : '💸'}</div>
    <h3 className="empty-state-title">
      {hasFilters ? 'No expenses found' : 'No expenses yet'}
    </h3>
    <p className="empty-state-sub">
      {hasFilters
        ? 'Try adjusting your search or filters to find what you\'re looking for.'
        : 'Add your first expense to start tracking your spending!'}
    </p>
  </div>
));
EmptyState.displayName = 'EmptyState';

/**
 * Full expense list rendered as cards.
 */
const ExpenseList = memo(({ expenses, allExpenses, onEdit, onDeleteRequest }) => {
  const hasFilters = expenses.length !== allExpenses.length;

  if (expenses.length === 0) {
    return <EmptyState hasFilters={hasFilters} />;
  }

  return (
    <div className="expense-list">
      <div className="expense-list-header">
        <h2 className="expense-list-title">Expenses</h2>
        <span className="expense-count">{expenses.length} results</span>
      </div>
      <div className="expense-cards-container">
        {expenses.map((expense) => (
          <ExpenseCard
            key={expense.id}
            expense={expense}
            onEdit={onEdit}
            onDeleteRequest={onDeleteRequest}
          />
        ))}
      </div>
    </div>
  );
});

ExpenseList.displayName = 'ExpenseList';
export default ExpenseList;
