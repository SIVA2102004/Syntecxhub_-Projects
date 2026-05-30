import React, { useMemo } from 'react';
import { RefreshCw, MapPin, Thermometer, Wind } from 'lucide-react';
import { getWeatherIconUrl, formatTemp, getWeatherGradient } from '../../utils/weatherHelpers';
import { getCurrentLocalDate, getCurrentLocalTime } from '../../utils/dateHelpers';

/**
 * Hero weather card — redesigned with gradient temp display and premium layout
 */
const CurrentWeatherCard = ({ weather, unit, onRefresh, loading, lastUpdated }) => {
  const displayData = useMemo(() => {
    if (!weather) return null;
    return {
      localDate: getCurrentLocalDate(weather.timezone),
      localTime: getCurrentLocalTime(weather.timezone),
      iconUrl: getWeatherIconUrl(weather.icon, '4x'),
      tempRaw: Math.round(
        unit === 'imperial' ? weather.temp * 9 / 5 + 32 : weather.temp
      ),
      feelsLike: Math.round(
        unit === 'imperial' ? weather.feelsLike * 9 / 5 + 32 : weather.feelsLike
      ),
      tempMax: Math.round(
        unit === 'imperial' ? weather.tempMax * 9 / 5 + 32 : weather.tempMax
      ),
      tempMin: Math.round(
        unit === 'imperial' ? weather.tempMin * 9 / 5 + 32 : weather.tempMin
      ),
      unitSymbol: unit === 'imperial' ? '°F' : '°C',
    };
  }, [weather, unit]);

  if (!weather || !displayData) return null;

  return (
    <div className="hero-card anim-fade-up">
      {/* Top row: city + time */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
            <MapPin size={14} style={{ color: 'var(--accent)' }} />
            <span style={{ fontSize: '22px', fontWeight: 800, letterSpacing: '-0.02em', fontFamily: "'Space Grotesk', sans-serif" }}>
              {weather.cityName}
            </span>
            <span style={{ fontSize: '14px', color: 'var(--text-muted)', fontWeight: 400, marginLeft: '2px' }}>
              {weather.country}
            </span>
          </div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            {displayData.localDate}
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '24px', fontWeight: 700, fontFamily: "'Space Grotesk',sans-serif", color: 'var(--text-secondary)' }}>
            {displayData.localTime}
          </div>
          <button
            onClick={onRefresh}
            disabled={loading}
            className="refresh-btn"
            style={{ marginTop: '6px', marginLeft: 'auto' }}
          >
            <RefreshCw size={11} className={loading ? 'animate-spin' : ''} />
            {lastUpdated
              ? `Updated ${lastUpdated.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`
              : 'Refresh'}
          </button>
        </div>
      </div>

      {/* Main temp row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
        {/* Temperature block */}
        <div>
          <div className="temp-display">
            {displayData.tempRaw}
            <span className="temp-unit">{displayData.unitSymbol}</span>
          </div>
          <div style={{ fontSize: '16px', fontWeight: 500, color: 'var(--text-secondary)', textTransform: 'capitalize', marginTop: '4px' }}>
            {weather.description}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginTop: '10px' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--text-muted)' }}>
              <Thermometer size={12} style={{ color: '#f87171' }} />
              H: <strong style={{ color: 'var(--text-primary)' }}>{displayData.tempMax}{displayData.unitSymbol}</strong>
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--text-muted)' }}>
              <Thermometer size={12} style={{ color: 'var(--accent)' }} />
              L: <strong style={{ color: 'var(--text-primary)' }}>{displayData.tempMin}{displayData.unitSymbol}</strong>
            </span>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              Feels {displayData.feelsLike}{displayData.unitSymbol}
            </span>
          </div>
        </div>

        {/* Weather icon */}
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <div style={{
            position: 'absolute', inset: '-20px',
            background: 'radial-gradient(circle, rgba(79,172,254,0.12) 0%, transparent 70%)',
            borderRadius: '50%',
          }} />
          <img
            src={displayData.iconUrl}
            alt={weather.condition}
            style={{ width: '120px', height: '120px', objectFit: 'contain', filter: 'drop-shadow(0 8px 24px rgba(79,172,254,0.3))', position: 'relative' }}
          />
        </div>
      </div>
    </div>
  );
};

export default CurrentWeatherCard;
