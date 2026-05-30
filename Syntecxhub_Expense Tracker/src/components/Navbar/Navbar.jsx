import React, { memo } from 'react';
import './Navbar.css';

/**
 * Top navigation bar with app branding and theme toggle.
 */
const Navbar = memo(({ isDark, onToggleTheme }) => {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="navbar-brand">
          <span className="navbar-logo">💸</span>
          <div className="navbar-title-group">
            <h1 className="navbar-title">ExpenseIQ</h1>
            <span className="navbar-tagline">Smart Expense Tracker</span>
          </div>
        </div>

        <div className="navbar-actions">
          <button
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Light Mode' : 'Dark Mode'}
          >
            <span className="theme-icon">{isDark ? '☀️' : '🌙'}</span>
            <span className="theme-label hide-mobile">
              {isDark ? 'Light' : 'Dark'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
});

Navbar.displayName = 'Navbar';
export default Navbar;
