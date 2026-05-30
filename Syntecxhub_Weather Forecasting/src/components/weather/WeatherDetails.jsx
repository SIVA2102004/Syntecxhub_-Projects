import React, { useMemo } from 'react';
import { Droplets, Wind, Gauge, Eye, Cloud, Thermometer } from 'lucide-react';
import { formatWindSpeed, getWindDirection, formatVisibility, formatPressure } from '../../utils/weatherHelpers';

/**
 * 6-metric details grid — redesigned with metric-card system
 */
const WeatherDetails = ({ weather, unit }) => {
  const details = useMemo(() => {
    if (!weather) return [];

    const feelsLike = unit === 'imperial'
      ? Math.round(weather.feelsLike * 9 / 5 + 32)
      : weather.feelsLike;

    return [
      {
        id: 'humidity',
        Icon: Droplets,
        label: 'Humidity',
        value: `${weather.humidity}%`,
        sub: weather.humidity > 70 ? 'High' : weather.humidity > 40 ? 'Moderate' : 'Low',
        iconBg: 'rgba(59,130,246,0.15)',
        iconColor: '#60a5fa',
      },
      {
        id: 'wind',
        Icon: Wind,
        label: 'Wind',
        value: formatWindSpeed(weather.windSpeed, unit),
        sub: `${getWindDirection(weather.windDeg)} direction`,
        iconBg: 'rgba(20,184,166,0.15)',
        iconColor: '#2dd4bf',
      },
      {
        id: 'pressure',
        Icon: Gauge,
        label: 'Pressure',
        value: formatPressure(weather.pressure),
        sub: weather.pressure > 1013 ? 'Above normal' : 'Below normal',
        iconBg: 'rgba(168,85,247,0.15)',
        iconColor: '#c084fc',
      },
      {
        id: 'visibility',
        Icon: Eye,
        label: 'Visibility',
        value: formatVisibility(weather.visibility),
        sub: weather.visibility >= 10000 ? 'Clear' : weather.visibility >= 5000 ? 'Good' : 'Poor',
        iconBg: 'rgba(245,158,11,0.15)',
        iconColor: '#fbbf24',
      },
      {
        id: 'clouds',
        Icon: Cloud,
        label: 'Cloud Cover',
        value: `${weather.clouds}%`,
        sub: weather.clouds < 25 ? 'Clear sky' : weather.clouds < 50 ? 'Partly cloudy' : 'Overcast',
        iconBg: 'rgba(148,163,184,0.15)',
        iconColor: '#94a3b8',
      },
      {
        id: 'feelsLike',
        Icon: Thermometer,
        label: 'Feels Like',
        value: `${feelsLike}°${unit === 'imperial' ? 'F' : 'C'}`,
        sub: feelsLike < (unit === 'imperial' ? weather.temp * 9 / 5 + 32 - 5 : weather.temp - 3)
          ? 'Feels colder'
          : feelsLike > (unit === 'imperial' ? weather.temp * 9 / 5 + 32 + 5 : weather.temp + 3)
            ? 'Feels warmer'
            : 'About right',
        iconBg: 'rgba(239,68,68,0.15)',
        iconColor: '#f87171',
      },
    ];
  }, [weather, unit]);

  if (!weather) return null;

  return (
    <div className="stagger" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
      {details.map(({ id, Icon, label, value, sub, iconBg, iconColor }) => (
        <div key={id} className="metric-card">
          <div className="metric-icon" style={{ background: iconBg }}>
            <Icon size={16} style={{ color: iconColor }} />
          </div>
          <div>
            <div className="metric-label">{label}</div>
            <div className="metric-value">{value}</div>
            <div className="metric-sub">{sub}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default WeatherDetails;
