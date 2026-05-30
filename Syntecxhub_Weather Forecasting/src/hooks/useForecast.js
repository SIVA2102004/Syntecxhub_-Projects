import { useState, useEffect, useCallback, useMemo } from 'react';
import { getForecast, getForecastByCoords } from '../services/weatherAPI';
import { groupForecastByDay } from '../utils/weatherHelpers';
import { DEFAULT_CITY } from '../config/api';

/**
 * Hook for fetching and processing 5-day forecast data
 */
export const useForecast = (city, coords = null, unit = 'metric') => {
  const [rawForecast, setRawForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchForecast = useCallback(async (targetCity, targetCoords, targetUnit) => {
    if (!targetCity && !targetCoords) return;

    setLoading(true);
    setError(null);

    try {
      let data;
      if (targetCoords?.lat && targetCoords?.lon) {
        data = await getForecastByCoords(targetCoords.lat, targetCoords.lon, targetUnit);
      } else {
        data = await getForecast(targetCity, targetUnit);
      }
      setRawForecast(data);
    } catch (err) {
      setError(err.message);
      setRawForecast(null);
    } finally {
      setLoading(false);
    }
  }, []);

  // Auto-fetch when city, coords, or unit changes
  useEffect(() => {
    const target = city || DEFAULT_CITY;
    fetchForecast(target, coords, unit);
  }, [city, coords, unit, fetchForecast]);

  // Memoized 5-day daily summary (groups 3h intervals by day)
  const dailyForecast = useMemo(() => {
    if (!rawForecast?.list) return [];
    const grouped = groupForecastByDay(rawForecast.list);
    // Skip "today" (index 0) since we show current weather separately
    return grouped.slice(1, 6);
  }, [rawForecast]);

  // Memoized next 24 hours (8 × 3h intervals)
  const hourlyForecast = useMemo(() => {
    if (!rawForecast?.list) return [];
    return rawForecast.list.slice(0, 8);
  }, [rawForecast]);

  // Memoized chart data for Recharts (next 5 days temperature trend)
  const chartData = useMemo(() => {
    if (!rawForecast?.list) return [];
    return rawForecast.list.slice(0, 16).map((item) => ({
      time: new Date(item.dt * 1000).toLocaleTimeString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      }),
      temp: Math.round(item.main.temp),
      feelsLike: Math.round(item.main.feels_like),
      humidity: item.main.humidity,
      wind: Math.round(item.wind.speed * 3.6),
    }));
  }, [rawForecast]);

  const refresh = useCallback(() => {
    fetchForecast(city || DEFAULT_CITY, coords, unit);
  }, [city, coords, unit, fetchForecast]);

  return {
    dailyForecast,
    hourlyForecast,
    chartData,
    loading,
    error,
    refresh,
  };
};
