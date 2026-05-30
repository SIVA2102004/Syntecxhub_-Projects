import React from 'react';
import { Cloud } from 'lucide-react';

/**
 * App Header — logo, unit toggle, theme toggle
 */
const Header = ({ unit, onUnitToggle, isDark, onThemeToggle }) => {
  return (
    <header className="app-header">
      {/* Logo */}
      <div className="logo-mark">
        <div className="logo-icon">
          <Cloud className="w-4 h-4 text-white" strokeWidth={2.5} />
        </div>
        <div>
          <div className="logo-text">WeatherNow</div>
          <div className="logo-sub">Live forecasts worldwide</div>
        </div>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {/* °C / °F toggle */}
        <div className="unit-toggle">
          <button
            className={`unit-btn ${unit === 'metric' ? 'active' : ''}`}
            onClick={() => unit !== 'metric' && onUnitToggle()}
          >
            °C
          </button>
          <button
            className={`unit-btn ${unit === 'imperial' ? 'active' : ''}`}
            onClick={() => unit !== 'imperial' && onUnitToggle()}
          >
            °F
          </button>
        </div>

        {/* Dark / Light toggle */}
        <button
          onClick={onThemeToggle}
          title={isDark ? 'Light mode' : 'Dark mode'}
          className="theme-toggle"
          style={{ display: 'flex', alignItems: 'center' }}
        >
          <div
            className="theme-toggle-thumb"
            style={{
              transform: isDark ? 'translateX(26px)' : 'translateX(0)',
              background: isDark
                ? 'linear-gradient(135deg,#4facfe,#00f2fe)'
                : 'linear-gradient(135deg,#f6d365,#fda085)',
            }}
          >
            {isDark ? '🌙' : '☀️'}
          </div>
        </button>
      </div>
    </header>
  );
};

export default Header;
