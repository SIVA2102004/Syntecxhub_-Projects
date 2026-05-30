import React from 'react';
import { Search } from 'lucide-react';

/**
 * Empty state when no weather data is loaded yet
 */
const EmptyState = ({ onSearch }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-8 py-20 px-6 text-center">
      {/* Animated weather illustration */}
      <div className="relative">
        <div className="text-8xl animate-bounce">🌤️</div>
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-16 h-2 bg-black/20 rounded-full blur-md" />
      </div>

      <div>
        <h2 className="text-white text-2xl font-bold mb-3">
          Where are you checking today?
        </h2>
        <p className="text-white/50 text-sm max-w-xs leading-relaxed">
          Search any city in the world to get real-time weather conditions, 
          5-day forecasts, and more.
        </p>
      </div>

      {/* Quick search prompt */}
      <button
        onClick={onSearch}
        className="flex items-center gap-3 px-8 py-4 bg-white/10 hover:bg-white/20 
                   border border-white/20 rounded-2xl text-white font-medium 
                   transition-all duration-200 hover:scale-105 backdrop-blur-sm"
      >
        <Search className="w-5 h-5" />
        Search a city to get started
      </button>

      {/* Popular cities */}
      <div className="flex flex-wrap gap-2 justify-center max-w-sm">
        {['New York', 'London', 'Tokyo', 'Dubai', 'Paris'].map((city) => (
          <button
            key={city}
            onClick={() => onSearch && onSearch(city)}
            className="px-4 py-2 bg-white/5 hover:bg-white/15 border border-white/10 
                       rounded-full text-white/70 hover:text-white text-sm 
                       transition-all duration-200"
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  );
};

export default EmptyState;
