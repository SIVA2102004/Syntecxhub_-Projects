import React from 'react';
import { AlertTriangle, RefreshCw, WifiOff } from 'lucide-react';

/**
 * Error display card with retry button
 */
const ErrorCard = ({ message, onRetry }) => {
  const isOffline = message?.toLowerCase().includes('internet') ||
    message?.toLowerCase().includes('network');

  return (
    <div className="flex flex-col items-center justify-center gap-6 py-16 px-6 text-center">
      {/* Icon */}
      <div className="w-20 h-20 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center">
        {isOffline ? (
          <WifiOff className="w-9 h-9 text-red-400" />
        ) : (
          <AlertTriangle className="w-9 h-9 text-red-400" />
        )}
      </div>

      {/* Message */}
      <div>
        <h3 className="text-white font-semibold text-lg mb-2">
          {isOffline ? 'No Internet Connection' : 'Something went wrong'}
        </h3>
        <p className="text-white/50 text-sm max-w-sm leading-relaxed">{message}</p>
      </div>

      {/* Retry button */}
      {onRetry && (
        <button
          onClick={onRetry}
          className="flex items-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 
                     text-white rounded-xl font-medium transition-all duration-200 
                     hover:scale-105 active:scale-95 shadow-lg shadow-blue-500/25"
        >
          <RefreshCw className="w-4 h-4" />
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorCard;
