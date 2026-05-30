import React, { useCallback } from 'react';
import { Clock, X } from 'lucide-react';

/**
 * Recent search history display
 */
const RecentSearches = ({ searches = [], onSelect, onRemove, onClearAll }) => {
  const handleSelect = useCallback(
    (city) => {
      if (onSelect) onSelect(city);
    },
    [onSelect]
  );

  const handleRemove = useCallback(
    (e, city) => {
      e.stopPropagation();
      if (onRemove) onRemove(city);
    },
    [onRemove]
  );

  if (!searches.length) return null;

  return (
    <div className="w-full max-w-2xl mx-auto mt-3">
      <div className="flex items-center justify-between mb-2 px-1">
        <div className="flex items-center gap-1.5 text-white/40 text-xs font-medium">
          <Clock className="w-3.5 h-3.5" />
          Recent Searches
        </div>
        <button
          onClick={onClearAll}
          className="text-white/30 hover:text-white/60 text-xs transition-colors"
        >
          Clear all
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {searches.map((city) => (
          <button
            key={city}
            onClick={() => handleSelect(city)}
            className="group flex items-center gap-2 px-3 py-1.5 
                       bg-white/5 hover:bg-white/15 border border-white/10 hover:border-white/25
                       rounded-full text-white/70 hover:text-white text-xs font-medium 
                       transition-all duration-200"
          >
            <Clock className="w-3 h-3 text-white/30" />
            {city}
            <span
              onClick={(e) => handleRemove(e, city)}
              className="text-white/30 hover:text-white/70 ml-0.5 transition-colors"
            >
              <X className="w-3 h-3" />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default RecentSearches;
