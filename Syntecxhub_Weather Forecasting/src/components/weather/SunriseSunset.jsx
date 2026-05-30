import React, { useMemo } from 'react';
import { formatTime } from '../../utils/dateHelpers';

const SunriseSunset = ({ sunrise, sunset, timezone = 0 }) => {
  const times = useMemo(() => {
    if (!sunrise || !sunset) return null;
    return {
      rise: formatTime(sunrise, timezone),
      set: formatTime(sunset, timezone),
      hours: Math.round((sunset - sunrise) / 3600),
    };
  }, [sunrise, sunset, timezone]);

  const sunPos = useMemo(() => {
    if (!sunrise || !sunset) return 0;
    const now = Math.floor(Date.now() / 1000);
    const elapsed = now - sunrise;
    const total = sunset - sunrise;
    return Math.max(0, Math.min(100, (elapsed / total) * 100));
  }, [sunrise, sunset]);

  if (!times) return null;

  const angle = (sunPos / 100) * 180 - 90;
  const rad = (angle * Math.PI) / 180;
  const cx = 100, cy = 80, r = 68;
  const sx = cx + r * Math.cos(rad);
  const sy = cy + r * Math.sin(rad);

  return (
    <div className="glass" style={{ padding: '20px' }}>
      <div className="section-label">Sunrise & Sunset</div>
      <svg viewBox="0 0 200 100" style={{ width: '100%', maxWidth: '240px', display: 'block', margin: '0 auto 12px' }}>
        <defs>
          <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f97316" />
            <stop offset="50%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>
        <path d="M 32 80 A 68 68 0 0 1 168 80" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="3" strokeLinecap="round" />
        <path d="M 32 80 A 68 68 0 0 1 168 80" fill="none" stroke="url(#arcGrad)" strokeWidth="3"
          strokeLinecap="round" strokeDasharray={`${sunPos * 2.37} 237`} />
        {sunPos > 1 && sunPos < 99 && (
          <>
            <circle cx={sx} cy={sy} r="9" fill="rgba(251,191,36,0.2)" />
            <circle cx={sx} cy={sy} r="5" fill="#fbbf24" />
          </>
        )}
        <line x1="24" y1="80" x2="176" y2="80" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
      </svg>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em' }}>Sunrise</div>
          <div style={{ fontSize: '18px', fontWeight: 700, fontFamily: "'Space Grotesk',sans-serif", color: '#fbbf24' }}>{times.rise}</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{times.hours}h daylight</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em' }}>Sunset</div>
          <div style={{ fontSize: '18px', fontWeight: 700, fontFamily: "'Space Grotesk',sans-serif", color: '#f97316' }}>{times.set}</div>
        </div>
      </div>
    </div>
  );
};

export default SunriseSunset;
