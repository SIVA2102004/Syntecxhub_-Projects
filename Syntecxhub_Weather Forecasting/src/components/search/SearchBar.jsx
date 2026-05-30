import React, { useRef, useState, useCallback, useEffect } from 'react';
import { Search, X, Mic, MicOff, MapPin } from 'lucide-react';
import { useVoiceSearch } from '../../hooks/useVoiceSearch';

/**
 * Search bar with auto-focus, voice search, and validation
 * useRef: auto-focus on load, clear input, focus on error
 * useCallback: optimized submit and clear handlers
 */
const SearchBar = ({ onSearch, onLocationSearch, loading }) => {
  const [inputValue, setInputValue] = useState('');
  const [validationError, setValidationError] = useState('');
  const inputRef = useRef(null); // useRef for direct DOM access

  // Auto-focus the search input when the component mounts
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Voice search callback - fills input with spoken text
  const handleVoiceResult = useCallback((transcript) => {
    setInputValue(transcript);
    setValidationError('');
    // Small delay to let user see the transcription before submitting
    setTimeout(() => {
      if (transcript.trim()) {
        onSearch(transcript.trim());
      }
    }, 500);
  }, [onSearch]);

  const { isListening, isSupported, startListening } = useVoiceSearch(handleVoiceResult);

  // Optimized submit handler via useCallback
  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      const trimmed = inputValue.trim();

      if (!trimmed) {
        setValidationError('Please enter a city name.');
        inputRef.current?.focus(); // useRef: focus invalid input
        return;
      }

      if (trimmed.length < 2) {
        setValidationError('City name must be at least 2 characters.');
        inputRef.current?.focus();
        return;
      }

      setValidationError('');
      onSearch(trimmed);
    },
    [inputValue, onSearch]
  );

  // Optimized clear handler via useCallback — uses useRef to refocus
  const handleClear = useCallback(() => {
    setInputValue('');
    setValidationError('');
    inputRef.current?.focus(); // useRef: clear and refocus
  }, []);

  const handleChange = useCallback((e) => {
    setInputValue(e.target.value);
    if (validationError) setValidationError('');
  }, [validationError]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape') handleClear();
  }, [handleClear]);

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        <div
          className={`flex items-center gap-3 px-4 py-3 rounded-2xl 
                     bg-white/10 backdrop-blur-md border transition-all duration-300
                     ${validationError
              ? 'border-red-400/60 shadow-lg shadow-red-500/10'
              : 'border-white/20 hover:border-white/40 focus-within:border-blue-400/60 focus-within:shadow-lg focus-within:shadow-blue-500/10'
            }`}
        >
          {/* Search Icon */}
          <Search className="w-5 h-5 text-white/50 flex-shrink-0" />

          {/* Input */}
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder="Search city (e.g. New York, Tokyo, Paris)..."
            className="flex-1 bg-transparent text-white placeholder-white/40 
                       outline-none text-sm font-medium"
            autoComplete="off"
            spellCheck="false"
          />

          {/* Clear button */}
          {inputValue && (
            <button
              type="button"
              onClick={handleClear}
              className="p-1 rounded-lg text-white/50 hover:text-white hover:bg-white/10 
                         transition-all duration-150"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          {/* Voice search button */}
          {isSupported && (
            <button
              type="button"
              onClick={startListening}
              title={isListening ? 'Listening...' : 'Voice search'}
              className={`p-1.5 rounded-lg transition-all duration-150
                         ${isListening
                  ? 'text-red-400 bg-red-400/10 animate-pulse'
                  : 'text-white/50 hover:text-white hover:bg-white/10'
                }`}
            >
              {isListening ? (
                <MicOff className="w-4 h-4" />
              ) : (
                <Mic className="w-4 h-4" />
              )}
            </button>
          )}

          {/* Divider */}
          <div className="w-px h-5 bg-white/20" />

          {/* Location button */}
          <button
            type="button"
            onClick={onLocationSearch}
            title="Use my location"
            className="p-1.5 rounded-lg text-white/50 hover:text-blue-400 
                       hover:bg-blue-400/10 transition-all duration-150"
          >
            <MapPin className="w-4 h-4" />
          </button>

          {/* Search button */}
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-1.5 bg-blue-500 hover:bg-blue-600 disabled:opacity-50 
                       text-white text-sm font-medium rounded-xl transition-all duration-200 
                       hover:scale-105 active:scale-95 disabled:hover:scale-100
                       shadow-md shadow-blue-500/30"
          >
            {loading ? '...' : 'Search'}
          </button>
        </div>

        {/* Validation error */}
        {validationError && (
          <p className="mt-2 text-red-400 text-xs font-medium px-2 animate-fade-in">
            ⚠ {validationError}
          </p>
        )}

        {/* Voice listening indicator */}
        {isListening && (
          <p className="mt-2 text-blue-300 text-xs font-medium px-2 animate-pulse">
            🎤 Listening... speak your city name
          </p>
        )}
      </form>
    </div>
  );
};

export default SearchBar;
