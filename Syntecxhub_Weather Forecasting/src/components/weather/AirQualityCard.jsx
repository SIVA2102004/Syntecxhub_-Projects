import React, { useMemo } from 'react';
import { getAQIInfo } from '../../utils/weatherHelpers';

const AirQualityCard = ({ aqiValue, aqiComponents }) => {
  const info = useMemo(() => aqiValue ? getAQIInfo(aqiValue) : null, [aqiValue]);
  const pollutants = useMemo(() => {
    if (!aqiComponents) return [];
    return [
      { k: 'PM2.5', v: aqiComponents.pm2_5?.toFixed(1) },
      { k: 'PM10',  v: aqiComponents.pm10?.toFixed(1) },
      { k: 'O₃',   v: aqiComponents.o3?.toFixed(1) },
      { k: 'NO₂',  v: aqiComponents.no2?.toFixed(1) },
    ].filter((p) => p.v !== undefined);
  }, [aqiComponents]);

  if (!info) return null;

  return (
    <div className="glass" style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
        <div className="section-label" style={{ margin: 0 }}>Air Quality</div>
        <span style={{
          padding: '3px 10px', borderRadius: '100px', fontSize: '11px', fontWeight: 700,
          background: info.bg, color: info.color, border: `1px solid ${info.color}40`,
        }}>
          {info.label}
        </span>
      </div>
      <div className="aqi-bar-track" style={{ marginBottom: '14px' }}>
        <div style={{
          height: '100%', borderRadius: '100px',
          width: `${info.percent}%`,
          background: info.color,
          boxShadow: `0 0 10px ${info.color}60`,
          transition: 'width 0.7s ease',
        }} />
      </div>
      {pollutants.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          {pollutants.map((p) => (
            <div key={p.k} style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '10px', padding: '10px 12px' }}>
              <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginBottom: '2px' }}>{p.k}</div>
              <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', fontFamily: "'Space Grotesk',sans-serif" }}>
                {p.v} <span style={{ fontSize: '10px', fontWeight: 400, color: 'var(--text-muted)' }}>μg/m³</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AirQualityCard;
