import React from 'react';
import { FiMenu, FiFileText, FiSun, FiMoon } from 'react-icons/fi';

/**
 * Header Component
 * 
 * Renders the top navigation bar with:
 * - Hamburger menu button (mobile only) to toggle the sidebar
 * - App title with NoteFlow branding and icon
 * - Dark mode toggle button (sun/moon icon)
 * 
 * @param {boolean} darkMode - Current dark mode state
 * @param {function} toggleDarkMode - Callback to toggle dark/light theme
 * @param {function} toggleSidebar - Callback to open/close the sidebar
 */
const Header = ({ darkMode, toggleDarkMode, toggleSidebar }) => {
  return (
    <header className="header">
      <div className="d-flex align-items-center">
        {/* Hamburger menu button — visible only on mobile via CSS */}
        <button
          className="menu-toggle btn"
          onClick={toggleSidebar}
          aria-label="Toggle sidebar navigation"
        >
          <FiMenu />
        </button>

        {/* App branding: icon + title */}
        <div className="app-title">
          <FiFileText />
          <span>NoteFlow</span>
        </div>
      </div>

      <div className="d-flex align-items-center">
        {/* Theme toggle: shows sun icon in dark mode, moon icon in light mode */}
        <button
          className="theme-toggle btn"
          onClick={toggleDarkMode}
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {darkMode ? <FiSun /> : <FiMoon />}
        </button>
      </div>
    </header>
  );
};

export default Header;
