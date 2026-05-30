import React, { memo } from 'react';
import { formatCurrency } from '../../utils/helpers';
import './SummaryCards.css';

/**
 * Dashboard summary cards showing key expense metrics.
 * Accepts memoised values from the parent to avoid re-renders.
 */
const SummaryCards = memo(({ totalExpenses, currentMonthTotal, expenseCount, monthlyBudget, onEditBudget }) => {
  const budgetUsed = monthlyBudget > 0 ? (currentMonthTotal / monthlyBudget) * 100 : 0;
  const isOverBudget = budgetUsed > 100;
  const isNearBudget = budgetUsed >= 80 && !isOverBudget;

  return (
    <div className="summary-grid">
      {/* Total All Time */}
      <div className="summary-card summary-total">
        <div className="summary-card-icon">💰</div>
        <div className="summary-card-body">
          <span className="summary-card-label">Total Expenses</span>
          <span className="summary-card-value">{formatCurrency(totalExpenses)}</span>
          <span className="summary-card-sub">{expenseCount} transactions</span>
        </div>
        <div className="summary-card-glow summary-glow-purple" />
      </div>

      {/* This Month */}
      <div className={`summary-card summary-month ${isOverBudget ? 'over-budget' : isNearBudget ? 'near-budget' : ''}`}>
        <div className="summary-card-icon">📅</div>
        <div className="summary-card-body">
          <span className="summary-card-label">This Month</span>
          <span className="summary-card-value">{formatCurrency(currentMonthTotal)}</span>
          {isOverBudget && (
            <span className="budget-alert">🚨 Over budget!</span>
          )}
          {isNearBudget && (
            <span className="budget-alert budget-warning">⚠️ Nearing limit</span>
          )}
        </div>
        <div className="summary-card-glow summary-glow-pink" />
      </div>

      {/* Monthly Budget */}
      <div className="summary-card summary-budget" id="budget-card">
        <div className="summary-card-icon">🎯</div>
        <div className="summary-card-body">
          <span className="summary-card-label">Monthly Budget</span>
          <span className="summary-card-value">
            {monthlyBudget > 0 ? formatCurrency(monthlyBudget) : 'Not Set'}
          </span>
          {monthlyBudget > 0 && (
            <div className="budget-progress-wrap">
              <div className="budget-progress-bar">
                <div
                  className={`budget-progress-fill ${isOverBudget ? 'over' : isNearBudget ? 'near' : ''}`}
                  style={{ width: `${Math.min(budgetUsed, 100)}%` }}
                />
              </div>
              <span className="budget-pct">{budgetUsed.toFixed(0)}% used</span>
            </div>
          )}
        </div>
        <button className="budget-edit-btn btn btn-sm btn-secondary" onClick={onEditBudget}>
          ✏️ Edit
        </button>
        <div className="summary-card-glow summary-glow-green" />
      </div>

      {/* Average per transaction */}
      <div className="summary-card summary-avg">
        <div className="summary-card-icon">📊</div>
        <div className="summary-card-body">
          <span className="summary-card-label">Avg. per Expense</span>
          <span className="summary-card-value">
            {expenseCount > 0 ? formatCurrency(totalExpenses / expenseCount) : '₹0'}
          </span>
          <span className="summary-card-sub">across all time</span>
        </div>
        <div className="summary-card-glow summary-glow-amber" />
      </div>
    </div>
  );
});

SummaryCards.displayName = 'SummaryCards';
export default SummaryCards;
