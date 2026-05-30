import React, { memo, useCallback } from 'react';
import { CATEGORIES, SORT_OPTIONS } from '../../utils/helpers';
import './FiltersBar.css';

/**
 * Search, filter, and sort toolbar.
 * All handlers are already useCallback-wrapped in the parent hook.
 */
const FiltersBar = memo(({
  searchQuery, onSearch,
  selectedCategory, onCategoryChange,
  sortOption, onSortChange,
  onAddExpense,
  onExportCSV,
  onDownloadPDF,
}) => {
  const handleSearch = useCallback((e) => onSearch(e.target.value), [onSearch]);
  const handleSort = useCallback((e) => onSortChange(e.target.value), [onSortChange]);

  return (
    <div className="filters-bar">
      {/* Search */}
      <div className="search-wrapper">
        <span className="search-icon">🔍</span>
        <input
          id="expense-search"
          type="text"
          className="search-input"
          placeholder="Search expenses..."
          value={searchQuery}
          onChange={handleSearch}
          aria-label="Search expenses"
        />
        {searchQuery && (
          <button className="search-clear" onClick={() => onSearch('')} aria-label="Clear search">✕</button>
        )}
      </div>

      {/* Category filter chips */}
      <div className="category-filter-row">
        {['All', ...Object.keys(CATEGORIES)].map((cat) => {
          const isAll = cat === 'All';
          const config = isAll ? null : CATEGORIES[cat];
          return (
            <button
              key={cat}
              className={`filter-chip ${selectedCategory === cat ? 'active' : ''}`}
              style={selectedCategory === cat && !isAll
                ? { borderColor: config.color, background: config.bg, color: config.color }
                : {}
              }
              onClick={() => onCategoryChange(cat)}
              aria-pressed={selectedCategory === cat}
              id={`filter-${cat.toLowerCase()}`}
            >
              {!isAll && <span>{config.icon}</span>}
              {cat}
            </button>
          );
        })}
      </div>

      {/* Sort + Action buttons row */}
      <div className="filters-actions-row">
        <div className="sort-wrapper">
          <span className="sort-icon">⇅</span>
          <select
            id="expense-sort"
            className="sort-select"
            value={sortOption}
            onChange={handleSort}
            aria-label="Sort expenses"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        <div className="action-buttons">
          <button
            className="btn btn-secondary btn-sm"
            onClick={onExportCSV}
            title="Export as CSV"
            id="export-csv-btn"
          >
            📥 CSV
          </button>
          <button
            className="btn btn-secondary btn-sm"
            onClick={onDownloadPDF}
            title="Download PDF Report"
            id="download-pdf-btn"
          >
            📄 PDF
          </button>
          <button
            className="btn btn-primary"
            onClick={onAddExpense}
            id="add-expense-btn"
          >
            ➕ Add Expense
          </button>
        </div>
      </div>
    </div>
  );
});

FiltersBar.displayName = 'FiltersBar';
export default FiltersBar;
