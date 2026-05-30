import React from 'react';

/**
 * CategoryFilter Component
 * 
 * Renders a horizontal row of pill-shaped buttons, one per category.
 * The currently active category is visually highlighted.
 * 
 * @param {string}   activeCategory    - The currently selected category
 * @param {function} setActiveCategory - Callback to change the active category
 * @param {array}    categories        - List of category strings to display
 */
const CategoryFilter = ({ activeCategory, setActiveCategory, categories }) => {
  return (
    <div className="category-filter">
      {categories.map((cat) => (
        <button
          key={cat}
          className={`category-pill ${activeCategory === cat ? 'active' : ''}`}
          onClick={() => setActiveCategory(cat)}
          aria-pressed={activeCategory === cat}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
