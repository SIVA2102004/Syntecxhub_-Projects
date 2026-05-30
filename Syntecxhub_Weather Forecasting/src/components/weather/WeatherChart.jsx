import React, { useMemo } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from 'recharts';

/**
 * Temperature trend chart — fixed Recharts width warning by using minHeight container
 */
const WeatherChart = ({ chartData = [], unit }) => {
  const sym = unit === 'imperial' ? '°F' : '°C';

  const data = useMemo(() =>
    chartData.map((item) => ({
      ...item,
      temp: unit === 'imperial' ? Math.round(item.temp * 9 / 5 + 32) : item.temp,
      feelsLike: unit === 'imperial' ? Math.round(item.feelsLike * 9 / 5 + 32) : item.feelsLike,
    })), [chartData, unit]);

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
      <div style={{
        background: '#0d1526',
        border: '1px solid rgba(79,172,254,0.25)',
        borderRadius: '12px',
        padding: '10px 14px',
        fontSize: '12px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
      }}>
        <p style={{ color: 'var(--text-muted)', marginBottom: '6px', fontSize: '11px' }}>{label}</p>
        {payload.map((p) => (
          <p key={p.dataKey} style={{ color: p.color, fontWeight: 600 }}>
            {p.name}: {p.value}{sym}
          </p>
        ))}
      </div>
    );
  };

  if (!data.length) return null;

  return (
    <div className="glass" style={{ padding: '20px' }}>
      <div className="section-label">Temperature Trend — 48h</div>
      {/* Key fix: explicit minHeight prevents Recharts -1 warning */}
      <div style={{ width: '100%', minHeight: '200px', height: '200px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 8, left: -24, bottom: 0 }}>
            <defs>
              <linearGradient id="gTemp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4facfe" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#4facfe" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gFeel" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f97316" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="time" tick={{ fill: 'rgba(150,180,220,0.4)', fontSize: 10 }}
              tickLine={false} axisLine={false} interval={3}
              tickFormatter={(v) => v.split(',')[1]?.trim() || v} />
            <YAxis tick={{ fill: 'rgba(150,180,220,0.4)', fontSize: 10 }}
              tickLine={false} axisLine={false}
              tickFormatter={(v) => `${v}${sym}`} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
            <Area type="monotone" dataKey="temp" name="Temperature"
              stroke="#4facfe" strokeWidth={2} fill="url(#gTemp)"
              dot={false} activeDot={{ r: 4, fill: '#4facfe', strokeWidth: 0 }} />
            <Area type="monotone" dataKey="feelsLike" name="Feels Like"
              stroke="#f97316" strokeWidth={1.5} strokeDasharray="4 2"
              fill="url(#gFeel)" dot={false}
              activeDot={{ r: 3, fill: '#f97316', strokeWidth: 0 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default WeatherChart;
