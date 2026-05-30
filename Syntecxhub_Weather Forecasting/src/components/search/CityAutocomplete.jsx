import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Search, X, Mic, MicOff, MapPin, Loader2, Globe } from 'lucide-react';
import { useDebounce } from '../../hooks/useDebounce';
import { useVoiceSearch } from '../../hooks/useVoiceSearch';
import { searchCities } from '../../services/weatherAPI';

/**
 * Convert ISO country code to flag emoji
 */
const toFlag = (code) => {
  if (!code || code.length !== 2) return '🌍';
  return code
    .toUpperCase()
    .replace(/./g, (char) => String.fromCodePoint(127397 + char.charCodeAt()));
};

/**
 * City Autocomplete Search — queries OWM Geocoding API for worldwide city suggestions
 * useRef: auto-focus, clear, validation focus
 * useCallback: stable handlers
 */
const CityAutocomplete = ({ onSearch, onLocationSearch, loading }) => {
  const [inputValue, setInputValue] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [validationError, setValidationError] = useState('');
  const inputRef = useRef(null);
  const dropdownRef = useRef(null);
  const debouncedQuery = useDebounce(inputValue, 320);

  // Auto-focus on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Fetch city suggestions when debounced query changes
  useEffect(() => {
    if (!debouncedQuery || debouncedQuery.trim().length < 2) {
      setSuggestions([]);
      setIsOpen(false);
      return;
    }

    const fetch = async () => {
      setSearching(true);
      try {
        const results = await searchCities(debouncedQuery, 8);
        setSuggestions(results);
        setIsOpen(results.length > 0);
        setActiveIndex(-1);
      } catch {
        setSuggestions([]);
        setIsOpen(false);
      } finally {
        setSearching(false);
      }
    };

    fetch();
  }, [debouncedQuery]);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (!dropdownRef.current?.contains(e.target) && !inputRef.current?.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Voice result fills input and searches
  const handleVoiceResult = useCallback(
    (transcript) => {
      setInputValue(transcript);
      setValidationError('');
      setTimeout(() => {
        if (transcript.trim()) onSearch(transcript.trim());
      }, 500);
    },
    [onSearch]
  );

  const { isListening, isSupported, startListening } = useVoiceSearch(handleVoiceResult);

  // Select a city from the dropdown
  const handleSelect = useCallback(
    (city) => {
      const label = city.state
        ? `${city.name}, ${city.state}, ${city.country}`
        : `${city.name}, ${city.country}`;
      setInputValue(city.name);
      setSuggestions([]);
      setIsOpen(false);
      setValidationError('');
      onSearch(city.name, { lat: city.lat, lon: city.lon });
    },
    [onSearch]
  );

  // Form submit (enter key or button)
  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      const trimmed = inputValue.trim();
      if (!trimmed) {
        setValidationError('Please enter a city name.');
        inputRef.current?.focus();
        return;
      }
      if (trimmed.length < 2) {
        setValidationError('City name must be at least 2 characters.');
        inputRef.current?.focus();
        return;
      }
      // If a suggestion is highlighted, select it
      if (activeIndex >= 0 && suggestions[activeIndex]) {
        handleSelect(suggestions[activeIndex]);
        return;
      }
      setValidationError('');
      setIsOpen(false);
      onSearch(trimmed);
    },
    [inputValue, activeIndex, suggestions, handleSelect, onSearch]
  );

  const handleClear = useCallback(() => {
    setInputValue('');
    setSuggestions([]);
    setIsOpen(false);
    setValidationError('');
    inputRef.current?.focus();
  }, []);

  const handleChange = useCallback((e) => {
    setInputValue(e.target.value);
    if (validationError) setValidationError('');
  }, [validationError]);

  // Keyboard navigation in dropdown
  const handleKeyDown = useCallback(
    (e) => {
      if (!isOpen) {
        if (e.key === 'Escape') handleClear();
        return;
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, suggestions.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, -1));
      } else if (e.key === 'Escape') {
        setIsOpen(false);
        setActiveIndex(-1);
      } else if (e.key === 'Enter' && activeIndex >= 0) {
        e.preventDefault();
        handleSelect(suggestions[activeIndex]);
      }
    },
    [isOpen, activeIndex, suggestions, handleSelect, handleClear]
  );

  return (
    <div className="relative w-full">
      <form onSubmit={handleSubmit}>
        {/* Input Container */}
        <div
          className={`search-input-container ${isOpen ? 'search-open' : ''} ${validationError ? 'search-error' : ''}`}
        >
          {/* Search icon or spinner */}
          <div className="search-icon-wrap">
            {searching ? (
              <Loader2 className="w-4 h-4 text-accent animate-spin" />
            ) : (
              <Search className="w-4 h-4 text-muted" />
            )}
          </div>

          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            onFocus={() => suggestions.length > 0 && setIsOpen(true)}
            placeholder="Search any city in the world..."
            className="search-input"
            autoComplete="off"
            spellCheck="false"
          />

          {/* Clear */}
          {inputValue && (
            <button type="button" onClick={handleClear} className="icon-btn">
              <X className="w-3.5 h-3.5" />
            </button>
          )}

          {/* Voice */}
          {isSupported && (
            <button
              type="button"
              onClick={startListening}
              title={isListening ? 'Listening...' : 'Voice search'}
              className={`icon-btn ${isListening ? 'text-red-400 animate-pulse' : ''}`}
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>
          )}

          {/* Location */}
          <button
            type="button"
            onClick={onLocationSearch}
            title="Use my location"
            className="icon-btn text-accent hover:bg-accent/10"
          >
            <MapPin className="w-4 h-4" />
          </button>

          {/* Search button */}
          <button type="submit" disabled={loading} className="search-btn">
            {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : 'Search'}
          </button>
        </div>

        {/* Validation error */}
        {validationError && (
          <p className="mt-1.5 text-red-400 text-xs font-medium px-1">⚠ {validationError}</p>
        )}
        {isListening && (
          <p className="mt-1.5 text-accent text-xs animate-pulse px-1">
            🎤 Listening... say your city name
          </p>
        )}
      </form>

      {/* Dropdown suggestions */}
      {isOpen && suggestions.length > 0 && (
        <div ref={dropdownRef} className="autocomplete-dropdown">
          <div className="autocomplete-header">
            <Globe className="w-3 h-3" />
            {suggestions.length} cities found
          </div>
          {suggestions.map((city, i) => (
            <button
              key={`${city.name}-${city.lat}-${city.lon}`}
              onClick={() => handleSelect(city)}
              className={`autocomplete-item ${i === activeIndex ? 'autocomplete-item-active' : ''}`}
            >
              <span className="city-flag">{toFlag(city.country)}</span>
              <div className="city-info">
                <span className="city-name">{city.name}</span>
                <span className="city-meta">
                  {[city.state, city.country].filter(Boolean).join(', ')}
                </span>
              </div>
              <span className="city-coords">
                {city.lat.toFixed(2)}°, {city.lon.toFixed(2)}°
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default CityAutocomplete;
