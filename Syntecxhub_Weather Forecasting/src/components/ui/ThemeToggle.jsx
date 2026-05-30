import React from 'react';
import { Sun, Moon } from 'lucide-react';

/**
 * Dark / Light mode toggle button
 */
const ThemeToggle = ({ isDark, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      className="relative w-14 h-7 rounded-full bg-white/10 border border-white/20 
                 transition-all duration-300 hover:bg-white/20 focus:outline-none 
                 focus:ring-2 focus:ring-blue-400/50"
    >
      {/* Track */}
      <div
        className={`absolute top-0.5 left-0.5 w-6 h-6 rounded-full transition-all duration-300 
                    flex items-center justify-center shadow-md
                    ${isDark ? 'translate-x-7 bg-blue-400' : 'translate-x-0 bg-amber-400'}`}
      >
        {isDark ? (
          <Moon className="w-3.5 h-3.5 text-white" />
        ) : (
          <Sun className="w-3.5 h-3.5 text-white" />
        )}
      </div>
    </button>
  );
};

export default ThemeToggle;
