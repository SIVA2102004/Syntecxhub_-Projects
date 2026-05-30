import React, { useMemo } from 'react';
import { getWeatherIconUrl } from '../../utils/weatherHelpers';
import { getHour } from '../../utils/dateHelpers';

const HourlyForecast = ({ hourly = [], unit, timezone = 0 }) => {
  const items = useMemo(() =>
    hourly.map((item, i) => ({
      key: item.dt,
      hour: i === 0 ? 'Now' : getHour(item.dt, timezone),
      icon: getWeatherIconUrl(item.weather[0].icon, '2x'),
      temp: unit === 'imperial'
        ? `${Math.round(item.main.temp * 9 / 5 + 32)}°`
        : `${Math.round(item.main.temp)}°`,
      pop: Math.round((item.pop || 0) * 100),
    })), [hourly, unit, timezone]);

  if (!items.length) return null;

  return (
    <div className="glass" style={{ padding: '20px' }}>
      <div className="section-label">Hourly Forecast — 24h</div>
      <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
        {items.map((item) => (
          <div key={item.key} className="hourly-item">
            <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-muted)' }}>{item.hour}</span>
            <img src={item.icon} alt="" style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
            <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)' }}>{item.temp}</span>
            {item.pop > 0 && (
              <span style={{ fontSize: '10px', color: '#60a5fa' }}>{item.pop}%</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default HourlyForecast;
