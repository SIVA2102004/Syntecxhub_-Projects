import React from 'react';

/**
 * Animated loading spinner with optional label
 */
const LoadingSpinner = ({ size = 'md', label = 'Loading weather data...' }) => {
  const sizes = {
    sm: 'w-6 h-6 border-2',
    md: 'w-12 h-12 border-4',
    lg: 'w-20 h-20 border-4',
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-12">
      <div className="relative">
        {/* Outer ring */}
        <div
          className={`${sizes[size]} rounded-full border-white/10 border-t-blue-400 animate-spin`}
        />
        {/* Inner pulse */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse" />
        </div>
      </div>
      {label && (
        <p className="text-white/60 text-sm animate-pulse font-medium">{label}</p>
      )}
    </div>
  );
};

export default LoadingSpinner;
