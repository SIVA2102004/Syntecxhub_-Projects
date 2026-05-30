import React, { useMemo } from 'react';
import { getWeatherGradient } from '../../utils/weatherHelpers';

/**
 * Full-page dynamic background that changes based on weather condition + time of day
 */
const DynamicBackground = ({ condition, icon, isDark }) => {
  const bgClass = useMemo(() => {
    if (isDark) return 'bg-dark';
    if (!condition) return 'bg-default';
    return getWeatherGradient(condition, icon);
  }, [condition, icon, isDark]);

  return (
    <div
      className={`fixed inset-0 -z-10 transition-all duration-1000 ${bgClass}`}
      aria-hidden="true"
    >
      {/* Layered noise grain for depth */}
      <div className="absolute inset-0 bg-noise opacity-[0.03] pointer-events-none" />

      {/* Floating orbs for glassmorphism depth */}
      <div className="absolute top-[-10%] right-[-5%] w-96 h-96 rounded-full bg-white/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-5%] w-80 h-80 rounded-full bg-white/5 blur-3xl pointer-events-none" />
    </div>
  );
};

export default DynamicBackground;
