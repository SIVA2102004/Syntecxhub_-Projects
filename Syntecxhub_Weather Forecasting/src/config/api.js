/**
 * API Configuration
 * Replace VITE_OWM_API_KEY in .env with your OpenWeatherMap API key
 * Get a free key at: https://openweathermap.org/api
 */

export const API_KEY = import.meta.env.VITE_OWM_API_KEY || '';

export const BASE_URL = 'https://api.openweathermap.org/data/2.5';
export const GEO_URL = 'https://api.openweathermap.org/geo/1.0';

export const ENDPOINTS = {
  currentWeather: `${BASE_URL}/weather`,
  forecast: `${BASE_URL}/forecast`,
  airPollution: `${BASE_URL}/air_pollution`,
  directGeocode: `${GEO_URL}/direct`,
  reverseGeocode: `${GEO_URL}/reverse`,
};

export const DEFAULT_CITY = 'London';
export const WEATHER_ICON_URL = 'https://openweathermap.org/img/wn';
