import { useState, useEffect, useCallback, useMemo } from 'react';
import { getCurrentWeather, getWeatherByCoords, getAirQuality } from '../services/weatherAPI';
import { DEFAULT_CITY } from '../config/api';

/**
 * Primary hook for fetching and managing current weather data
 */
export const useWeather = (city, coords = null, unit = 'metric') => {
  const [weatherData, setWeatherData] = useState(null);
  const [airQuality, setAirQuality] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchWeather = useCallback(async (targetCity, targetCoords, targetUnit) => {
    if (!targetCity && !targetCoords) return;

    setLoading(true);
    setError(null);

    try {
      let data;
      if (targetCoords?.lat && targetCoords?.lon) {
        data = await getWeatherByCoords(targetCoords.lat, targetCoords.lon, targetUnit);
      } else {
        data = await getCurrentWeather(targetCity, targetUnit);
      }

      setWeatherData(data);
      setLastUpdated(new Date());

      // Fetch air quality using the coordinates from weather response
      try {
        const aqData = await getAirQuality(data.coord.lat, data.coord.lon);
        setAirQuality(aqData);
      } catch {
        // AQI is optional — don't fail the whole request
        setAirQuality(null);
      }
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  // Auto-fetch when city or coords or unit changes
  useEffect(() => {
    const target = city || DEFAULT_CITY;
    fetchWeather(target, coords, unit);
  }, [city, coords, unit, fetchWeather]);

  // Refresh function (stable reference via useCallback)
  const refresh = useCallback(() => {
    fetchWeather(city || DEFAULT_CITY, coords, unit);
  }, [city, coords, unit, fetchWeather]);

  // Memoized computed display values to avoid recalculation on re-renders
  const computedValues = useMemo(() => {
    if (!weatherData) return null;

    return {
      cityName: weatherData.name,
      country: weatherData.sys?.country,
      temp: Math.round(weatherData.main?.temp),
      feelsLike: Math.round(weatherData.main?.feels_like),
      tempMin: Math.round(weatherData.main?.temp_min),
      tempMax: Math.round(weatherData.main?.temp_max),
      humidity: weatherData.main?.humidity,
      pressure: weatherData.main?.pressure,
      windSpeed: weatherData.wind?.speed,
      windDeg: weatherData.wind?.deg,
      visibility: weatherData.visibility,
      condition: weatherData.weather?.[0]?.main,
      description: weatherData.weather?.[0]?.description,
      icon: weatherData.weather?.[0]?.icon,
      sunrise: weatherData.sys?.sunrise,
      sunset: weatherData.sys?.sunset,
      timezone: weatherData.timezone,
      lat: weatherData.coord?.lat,
      lon: weatherData.coord?.lon,
      clouds: weatherData.clouds?.all,
    };
  }, [weatherData]);

  // Memoized AQI info
  const aqiValue = useMemo(() => {
    return airQuality?.list?.[0]?.main?.aqi ?? null;
  }, [airQuality]);

  const aqiComponents = useMemo(() => {
    return airQuality?.list?.[0]?.components ?? null;
  }, [airQuality]);

  return {
    weatherData: computedValues,
    rawData: weatherData,
    aqiValue,
    aqiComponents,
    loading,
    error,
    lastUpdated,
    refresh,
  };
};
