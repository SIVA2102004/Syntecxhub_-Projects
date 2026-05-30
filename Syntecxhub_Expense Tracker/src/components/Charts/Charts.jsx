import React, { memo } from 'react';
import {
  ResponsiveContainer,
  AreaChart, Area,
  BarChart, Bar,
  PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from 'recharts';
import { CATEGORIES, formatCurrency, getMonthLabel } from '../../utils/helpers';
import './Charts.css';

// Recharts custom tooltip
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="chart-tooltip">
        <p className="chart-tooltip-label">{label}</p>
        <p className="chart-tooltip-value">{formatCurrency(payload[0].value)}</p>
      </div>
    );
  }
  return null;
};

// Pie chart custom label
const RADIAN = Math.PI / 180;
const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  if (percent < 0.05) return null;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={700}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

/**
 * Charts panel: monthly trend (area), category breakdown (pie), monthly comparison (bar).
 */
const Charts = memo(({ monthlyData, categoryData }) => {
  const monthlyChartData = monthlyData.map((d) => ({
    ...d,
    label: getMonthLabel(d.month),
  }));

  const pieColors = Object.values(CATEGORIES).map((c) => c.color);

  if (monthlyData.length === 0 && categoryData.length === 0) return null;

  return (
    <div className="charts-section">
      <h2 className="charts-section-title">📊 Analytics</h2>

      <div className="charts-grid">
        {/* Monthly Trend – Area Chart */}
        {monthlyChartData.length > 0 && (
          <div className="chart-card" id="monthly-trend-chart">
            <h3 className="chart-card-title">Monthly Spending Trend</h3>
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={monthlyChartData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: 'var(--text-muted)' }} tickLine={false} axisLine={false}
                  tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="total"
                  stroke="#7C3AED"
                  strokeWidth={2.5}
                  fill="url(#colorTotal)"
                  dot={{ fill: '#7C3AED', r: 4, strokeWidth: 2, stroke: 'var(--bg-surface)' }}
                  activeDot={{ r: 6 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Category Pie Chart */}
        {categoryData.length > 0 && (
          <div className="chart-card" id="category-pie-chart">
            <h3 className="chart-card-title">Spending by Category</h3>
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  outerRadius={95}
                  dataKey="value"
                  labelLine={false}
                  label={renderCustomLabel}
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => formatCurrency(v)} />
                <Legend
                  formatter={(value) => {
                    const cat = CATEGORIES[value];
                    return cat ? `${cat.icon} ${value}` : value;
                  }}
                  wrapperStyle={{ fontSize: 12 }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Monthly Bar Chart */}
        {monthlyChartData.length > 0 && (
          <div className="chart-card chart-card-wide" id="monthly-bar-chart">
            <h3 className="chart-card-title">Monthly Comparison</h3>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={monthlyChartData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: 'var(--text-muted)' }} tickLine={false} axisLine={false}
                  tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="total" fill="#7C3AED" radius={[6, 6, 0, 0]} maxBarSize={60}>
                  {monthlyChartData.map((entry, index) => (
                    <Cell
                      key={`bar-${index}`}
                      fill={index === monthlyChartData.length - 1 ? '#A78BFA' : '#7C3AED'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
});

Charts.displayName = 'Charts';
export default Charts;
