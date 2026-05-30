import React from 'react';
import { FiGrid, FiHeart, FiArchive, FiTag } from 'react-icons/fi';

/**
 * Sidebar Component
 * 
 * Renders a collapsible sidebar with two navigation sections:
 * 1. MAIN — All Notes, Favorites, Archived (with count badges)
 * 2. CATEGORIES — One entry per category (excluding 'All') with note counts
 * 
 * On mobile, the sidebar slides in as an overlay controlled by isOpen/closeSidebar.
 * 
 * @param {string}   activeView   - Currently active navigation view identifier
 * @param {function} setActiveView - Callback to change the active view
 * @param {array}    categories   - List of category strings (includes 'All')
 * @param {array}    notes        - Full array of note objects for count calculations
 * @param {boolean}  isOpen       - Whether the sidebar is open (mobile)
 * @param {function} closeSidebar - Callback to close the sidebar overlay
 */
const Sidebar = ({ activeView, setActiveView, categories, notes, isOpen, closeSidebar }) => {

  // --- Count helpers ---

  /** Count of non-archived notes */
  const allCount = notes.filter((n) => !n.isArchived).length;

  /** Count of favorited, non-archived notes */
  const favoritesCount = notes.filter((n) => n.isFavorite && !n.isArchived).length;

  /** Count of archived notes */
  const archivedCount = notes.filter((n) => n.isArchived).length;

  /**
   * Returns the number of non-archived notes that belong to a given category.
   * @param {string} category
   */
  const getCategoryCount = (category) =>
    notes.filter((n) => n.category === category && !n.isArchived).length;

  /**
   * Handles selecting a nav item: sets the view and closes the sidebar on mobile.
   * @param {string} view
   */
  const handleNavClick = (view) => {
    setActiveView(view);
    closeSidebar();
  };

  // Main navigation items with icons and computed counts
  const mainNavItems = [
    { id: 'all', label: 'All Notes', icon: <FiGrid />, count: allCount },
    { id: 'favorites', label: 'Favorites', icon: <FiHeart />, count: favoritesCount },
    { id: 'archived', label: 'Archived', icon: <FiArchive />, count: archivedCount },
  ];

  // Filter out the generic 'All' entry — each remaining category gets its own nav item
  const filteredCategories = categories.filter((cat) => cat !== 'All');

  return (
    <>
      {/* Overlay backdrop (mobile) — click to close sidebar */}
      <div
        className={`sidebar-overlay ${isOpen ? 'show' : ''}`}
        onClick={closeSidebar}
      />

      {/* Sidebar panel */}
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>

        {/* ── MAIN section ── */}
        <div className="sidebar-section">
          <h6 className="sidebar-heading">MAIN</h6>
          <nav>
            {mainNavItems.map((item) => (
              <div
                key={item.id}
                className={`nav-item ${activeView === item.id ? 'active' : ''}`}
                onClick={() => handleNavClick(item.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && handleNavClick(item.id)}
              >
                <span className="nav-item-icon">{item.icon}</span>
                <span className="nav-item-label">{item.label}</span>
                <span className="badge">{item.count}</span>
              </div>
            ))}
          </nav>
        </div>

        {/* ── CATEGORIES section ── */}
        <div className="sidebar-section">
          <h6 className="sidebar-heading">CATEGORIES</h6>
          <nav>
            {filteredCategories.map((category) => (
              <div
                key={category}
                className={`nav-item ${activeView === category ? 'active' : ''}`}
                onClick={() => handleNavClick(category)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && handleNavClick(category)}
              >
                <span className="nav-item-icon"><FiTag /></span>
                <span className="nav-item-label">{category}</span>
                <span className="badge">{getCategoryCount(category)}</span>
              </div>
            ))}
          </nav>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
