import React, { useRef, useEffect } from 'react';
import { FiSearch } from 'react-icons/fi';

/**
 * SearchBar Component
 * 
 * A controlled search input with a leading search icon.
 * Automatically focuses the input field when the component mounts.
 * 
 * @param {string}   searchQuery    - Current search query value
 * @param {function} setSearchQuery - Callback to update the search query
 */
const SearchBar = ({ searchQuery, setSearchQuery }) => {
  /** Ref for the input element — used for auto-focus */
  const inputRef = useRef(null);

  // Auto-focus the search input on mount
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  return (
    <div className="search-bar">
      {/* Leading search icon */}
      <FiSearch className="search-icon" />

      {/* Controlled search input */}
      <input
        ref={inputRef}
        type="text"
        className="form-control"
        placeholder="Search notes by title or content..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        aria-label="Search notes"
      />
    </div>
  );
};

export default SearchBar;
