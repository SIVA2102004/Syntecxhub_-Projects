import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { toast } from 'react-toastify';
import { Star, Clock, X, RefreshCw, AlertTriangle, WifiOff, Globe2 } from 'lucide-react';

// Layout
import Header from '../components/layout/Header';
import DynamicBackground from '../components/layout/DynamicBackground';

// Search
import CityAutocomplete from '../components/search/CityAutocomplete';

// Weather
import CurrentWeatherCard from '../components/weather/CurrentWeatherCard';
import WeatherDetails from '../components/weather/WeatherDetails';
import ForecastCard from '../components/weather/ForecastCard';
import HourlyForecast from '../components/weather/HourlyForecast';
import WeatherChart from '../components/weather/WeatherChart';
import SunriseSunset from '../components/weather/SunriseSunset';
import AirQualityCard from '../components/weather/AirQualityCard';

// Hooks
import { useWeather } from '../hooks/useWeather';
import { useForecast } from '../hooks/useForecast';
import { useGeolocation } from '../hooks/useGeolocation';
import { useLocalStorage } from '../hooks/useLocalStorage';

import { DEFAULT_CITY } from '../config/api';

const MAX_RECENT = 6;

/**
 * Country code → flag emoji
 */
const toFlag = (code) => {
  if (!code || code.length !== 2) return '🌍';
  return code.toUpperCase().replace(/./g, (c) => String.fromCodePoint(127397 + c.charCodeAt()));
};

/**
 * Main Dashboard — two-panel layout with sidebar + main content
 */
const Dashboard = () => {
  const [unit, setUnit] = useLocalStorage('weather_unit', 'metric');
  const [isDark, setIsDark] = useLocalStorage('weather_dark', true);
  const [recentSearches, setRecentSearches] = useLocalStorage('weather_recent', []);
  const [favorites, setFavorites] = useLocalStorage('weather_favorites', []);

  const [activeCity, setActiveCity] = useState(DEFAULT_CITY);
  const [activeCoords, setActiveCoords] = useState(null);

  const { location, loading: geoLoading, error: geoError, getLocation } = useGeolocation();

  const { weatherData, aqiValue, aqiComponents, loading: wLoading, error: wError, lastUpdated, refresh } =
    useWeather(activeCity, activeCoords, unit);
  const { dailyForecast, hourlyForecast, chartData, loading: fLoading } =
    useForecast(activeCity, activeCoords, unit);

  const isLoading = wLoading || fLoading || geoLoading;

  // When geolocation resolves
  useEffect(() => {
    if (location.lat && location.lon) {
      setActiveCoords(location);
      setActiveCity('');
    }
  }, [location]);

  useEffect(() => { if (geoError) toast.error(geoError, { icon: '📍' }); }, [geoError]);
  useEffect(() => { if (wError) toast.error(wError, { icon: '⚠️' }); }, [wError]);

  const handleSearch = useCallback((city, coords = null) => {
    const trimmed = city.trim();
    if (!trimmed && !coords) return;

    const normalized = trimmed
      .split(' ')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join(' ');

    if (coords) {
      setActiveCoords(coords);
      setActiveCity(normalized);
    } else {
      setActiveCity(normalized);
      setActiveCoords(null);
    }

    if (normalized) {
      setRecentSearches((prev) => {
        const filtered = prev.filter((c) => c.toLowerCase() !== normalized.toLowerCase());
        return [normalized, ...filtered].slice(0, MAX_RECENT);
      });
      toast.success(`Fetching weather for ${normalized}`, { icon: '🌍', autoClose: 1800 });
    }
  }, [setRecentSearches]);

  const handleLocationSearch = useCallback(() => {
    getLocation();
    toast.info('Getting your location...', { icon: '📍', autoClose: 1500 });
  }, [getLocation]);

  const handleUnitToggle = useCallback(() => {
    setUnit((p) => (p === 'metric' ? 'imperial' : 'metric'));
  }, [setUnit]);

  const handleThemeToggle = useCallback(() => setIsDark((p) => !p), [setIsDark]);

  const handleRefresh = useCallback(() => {
    refresh();
    toast.info('Refreshing...', { icon: '🔄', autoClose: 1200 });
  }, [refresh]);

  const handleToggleFavorite = useCallback((city) => {
    setFavorites((prev) => {
      if (prev.includes(city)) {
        toast.info(`${city} removed`, { icon: '⭐', autoClose: 1200 });
        return prev.filter((c) => c !== city);
      }
      toast.success(`${city} saved!`, { icon: '⭐', autoClose: 1200 });
      return [...prev, city];
    });
  }, [setFavorites]);

  const handleRemoveFav = useCallback((city) => {
    setFavorites((p) => p.filter((c) => c !== city));
  }, [setFavorites]);

  const handleRemoveRecent = useCallback((city) => {
    setRecentSearches((p) => p.filter((c) => c !== city));
  }, [setRecentSearches]);

  const displayCity = useMemo(() => weatherData?.cityName || activeCity, [weatherData, activeCity]);
  const isFavorited = displayCity && favorites.includes(displayCity);

  return (
    <div className="app-wrapper">
      {/* Background */}
      <DynamicBackground condition={weatherData?.condition} icon={weatherData?.icon} isDark={isDark} />
      <div className="world-dots" />
      <div className="orb orb-1" />
      <div className="orb orb-2" />

      {/* Header */}
      <Header unit={unit} onUnitToggle={handleUnitToggle} isDark={isDark} onThemeToggle={handleThemeToggle} />

      <div className="app-body">
        {/* ─── SIDEBAR ─── */}
        <aside className="sidebar">
          {/* Search */}
          <div className="sidebar-section">
            <div style={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: '8px' }}>
              Search City
            </div>
            <CityAutocomplete
              onSearch={handleSearch}
              onLocationSearch={handleLocationSearch}
              loading={isLoading}
            />
          </div>

          <div className="sidebar-divider" />

          {/* Favorites */}
          {(favorites.length > 0 || displayCity) && (
            <div className="sidebar-section">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <div style={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)' }}>
                  ⭐ Favorites
                </div>
                {displayCity && (
                  <button
                    onClick={() => handleToggleFavorite(displayCity)}
                    style={{
                      fontSize: '10px', fontWeight: 600, padding: '3px 8px', borderRadius: '6px',
                      background: isFavorited ? 'rgba(251,191,36,0.12)' : 'rgba(255,255,255,0.05)',
                      border: `1px solid ${isFavorited ? 'rgba(251,191,36,0.3)' : 'rgba(255,255,255,0.1)'}`,
                      color: isFavorited ? '#fbbf24' : 'var(--text-muted)',
                      cursor: 'pointer', transition: 'all 0.15s',
                    }}
                  >
                    {isFavorited ? '★ Saved' : '☆ Save'}
                  </button>
                )}
              </div>
              {favorites.length === 0 && (
                <p style={{ fontSize: '11px', color: 'var(--text-muted)', textAlign: 'center', padding: '8px 0' }}>
                  No saved cities yet
                </p>
              )}
              {favorites.map((city) => (
                <div key={city} className={`city-chip ${city === displayCity ? 'active' : ''}`}
                  onClick={() => handleSearch(city)}>
                  <span className="city-chip-flag">🌍</span>
                  <span className="city-chip-name">{city}</span>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleRemoveFav(city); }}
                    style={{ color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer', padding: '2px', borderRadius: '4px', display: 'flex' }}
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Recent searches */}
          {recentSearches.length > 0 && (
            <>
              <div className="sidebar-divider" />
              <div className="sidebar-section">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <div style={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)' }}>
                    🕐 Recent
                  </div>
                  <button
                    onClick={() => { setRecentSearches([]); }}
                    style={{ fontSize: '10px', color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}
                  >
                    Clear
                  </button>
                </div>
                {recentSearches.map((city) => (
                  <div key={city} className={`city-chip ${city === displayCity ? 'active' : ''}`}
                    onClick={() => handleSearch(city)}>
                    <Clock size={12} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                    <span className="city-chip-name">{city}</span>
                    <button
                      onClick={(e) => { e.stopPropagation(); handleRemoveRecent(city); }}
                      style={{ color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer', padding: '2px', borderRadius: '4px', display: 'flex' }}
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}

          <div className="sidebar-divider" />

          {/* Popular cities */}
          <div className="sidebar-section">
            <div style={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <Globe2 size={10} /> Popular Cities
            </div>
            {[
              { name: 'New York', flag: '🇺🇸' }, { name: 'London', flag: '🇬🇧' },
              { name: 'Tokyo', flag: '🇯🇵' }, { name: 'Dubai', flag: '🇦🇪' },
              { name: 'Paris', flag: '🇫🇷' }, { name: 'Sydney', flag: '🇦🇺' },
              { name: 'Mumbai', flag: '🇮🇳' }, { name: 'Singapore', flag: '🇸🇬' },
            ].map(({ name, flag }) => (
              <div key={name} className={`city-chip ${name === displayCity ? 'active' : ''}`}
                onClick={() => handleSearch(name)}>
                <span className="city-chip-flag">{flag}</span>
                <span className="city-chip-name">{name}</span>
              </div>
            ))}
          </div>
        </aside>

        {/* ─── MAIN CONTENT ─── */}
        <main className="main-content">
          {isLoading && !weatherData ? (
            /* Loading state */
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1, gap: '16px', padding: '60px 0' }}>
              <div className="spinner-ring" />
              <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>Fetching weather data...</p>
            </div>
          ) : wError && !weatherData ? (
            /* Error state */
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1, gap: '20px', padding: '60px 20px', textAlign: 'center' }}>
              <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {wError.includes('internet') ? <WifiOff size={28} style={{ color: '#f87171' }} /> : <AlertTriangle size={28} style={{ color: '#f87171' }} />}
              </div>
              <div>
                <h3 style={{ color: 'var(--text-primary)', fontWeight: 700, fontSize: '18px', marginBottom: '8px' }}>Weather Unavailable</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '13px', maxWidth: '320px' }}>{wError}</p>
              </div>
              <button onClick={handleRefresh} className="search-btn">
                <RefreshCw size={14} /> Try Again
              </button>
            </div>
          ) : !weatherData ? (
            /* Empty state */
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1, gap: '24px', padding: '60px 20px', textAlign: 'center' }}>
              <div style={{ fontSize: '72px', lineHeight: 1 }}>🌤️</div>
              <div>
                <h2 style={{ color: 'var(--text-primary)', fontSize: '24px', fontWeight: 800, marginBottom: '10px', fontFamily: "'Space Grotesk',sans-serif" }}>
                  Where are you checking?
                </h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>
                  Search any city using the panel on the left
                </p>
              </div>
            </div>
          ) : (
            /* Weather content */
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <CurrentWeatherCard weather={weatherData} unit={unit} onRefresh={handleRefresh} loading={isLoading} lastUpdated={lastUpdated} />
              <WeatherDetails weather={weatherData} unit={unit} />
              {hourlyForecast.length > 0 && <HourlyForecast hourly={hourlyForecast} unit={unit} timezone={weatherData.timezone} />}
              {dailyForecast.length > 0 && <ForecastCard forecast={dailyForecast} unit={unit} timezone={weatherData.timezone} />}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
                {chartData.length > 0 && <WeatherChart chartData={chartData} unit={unit} />}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <SunriseSunset sunrise={weatherData.sunrise} sunset={weatherData.sunset} timezone={weatherData.timezone} />
                  {aqiValue && <AirQualityCard aqiValue={aqiValue} aqiComponents={aqiComponents} />}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
