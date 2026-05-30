import React, { useMemo } from 'react';
import { getWeatherIconUrl } from '../../utils/weatherHelpers';
import { getDayAbbr, formatDate } from '../../utils/dateHelpers';

const ForecastCard = ({ forecast = [], unit, timezone = 0 }) => {
  const items = useMemo(() => {
    const toTemp = (t) => unit === 'imperial' ? Math.round(t * 9 / 5 + 32) : Math.round(t);
    return forecast.map((day, i) => ({
      key: day.dt,
      day: i === 0 ? 'Tomorrow' : getDayAbbr(day.dt, timezone),
      date: formatDate(day.dt, timezone, 'MMM D'),
      icon: getWeatherIconUrl(day.icon, '2x'),
      condition: day.condition,
      max: toTemp(day.tempMax),
      min: toTemp(day.tempMin),
      humidity: day.humidity,
    }));
  }, [forecast, unit, timezone]);

  if (!items.length) return null;

  const allMax = items.map((d) => d.max);
  const allMin = items.map((d) => d.min);
  const gMax = Math.max(...allMax);
  const gMin = Math.min(...allMin);
  const range = gMax - gMin || 1;
  const sym = unit === 'imperial' ? '°F' : '°C';

  return (
    <div className="glass" style={{ padding: '20px' }}>
      <div className="section-label">5-Day Forecast</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        {items.map((day) => {
          const lo = ((day.min - gMin) / range) * 100;
          const hi = ((day.max - gMin) / range) * 100;
          return (
            <div key={day.key} className="forecast-row">
              {/* Day */}
              <div style={{ width: '76px', flexShrink: 0 }}>
                <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)' }}>{day.day}</div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{day.date}</div>
              </div>

              {/* Icon + condition */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', width: '100px', flexShrink: 0 }}>
                <img src={day.icon} alt={day.condition} style={{ width: '32px', height: '32px' }} />
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {day.condition}
                </span>
              </div>

              {/* Temp range bar */}
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)', width: '32px', textAlign: 'right' }}>
                  {day.min}{sym}
                </span>
                <div style={{ flex: 1, height: '4px', background: 'rgba(255,255,255,0.07)', borderRadius: '100px', position: 'relative', overflow: 'hidden' }}>
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    height: '100%',
                    borderRadius: '100px',
                    background: 'linear-gradient(90deg, #60a5fa, #f97316)',
                    left: `${lo}%`,
                    width: `${Math.max(hi - lo, 5)}%`,
                  }} />
                </div>
                <span style={{ fontSize: '12px', color: 'var(--text-primary)', fontWeight: 600, width: '36px' }}>
                  {day.max}{sym}
                </span>
              </div>

              {/* Humidity */}
              <div style={{ width: '36px', textAlign: 'right', fontSize: '11px', color: '#60a5fa', flexShrink: 0 }}>
                {day.humidity}%
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ForecastCard;
