import React, { useCallback } from 'react';
import { Star, StarOff, X } from 'lucide-react';

/**
 * Saved favorite cities strip
 */
const FavoriteCities = ({ favorites = [], activeCity, onSelect, onRemove, onToggle, weather }) => {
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

  // Add/remove current city from favorites
  const isFavorited = activeCity && favorites.includes(activeCity);

  return (
    <div className="flex items-center gap-3 flex-wrap">
      {/* Favorite toggle for current city */}
      {activeCity && (
        <button
          onClick={() => onToggle && onToggle(activeCity)}
          title={isFavorited ? 'Remove from favorites' : 'Save to favorites'}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium 
                     border transition-all duration-200
                     ${isFavorited
              ? 'bg-amber-400/15 border-amber-400/30 text-amber-400 hover:bg-amber-400/25'
              : 'bg-white/5 border-white/15 text-white/50 hover:text-white hover:bg-white/10'
            }`}
        >
          {isFavorited ? (
            <Star className="w-3 h-3 fill-current" />
          ) : (
            <Star className="w-3 h-3" />
          )}
          {isFavorited ? 'Saved' : 'Save city'}
        </button>
      )}

      {/* Favorite city chips */}
      {favorites.map((city) => (
        <button
          key={city}
          onClick={() => handleSelect(city)}
          className={`group flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium 
                     border transition-all duration-200
                     ${city === activeCity
              ? 'bg-blue-500/20 border-blue-400/40 text-blue-300'
              : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10 hover:text-white hover:border-white/20'
            }`}
        >
          <Star className="w-3 h-3 fill-current text-amber-400" />
          {city}
          <span
            onClick={(e) => handleRemove(e, city)}
            className="opacity-0 group-hover:opacity-100 text-white/40 hover:text-white/70 
                       transition-all duration-150 ml-0.5"
          >
            <X className="w-3 h-3" />
          </span>
        </button>
      ))}
    </div>
  );
};

export default FavoriteCities;
