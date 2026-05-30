import axios from 'axios';
import { API_KEY, ENDPOINTS } from '../config/api';

// Create axios instance with default config
const weatherClient = axios.create({
  timeout: 10000,
  params: { appid: API_KEY, units: 'metric' },
});

// Response interceptor for unified error handling
weatherClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      throw new Error('No internet connection. Please check your network.');
    }
    if (error.response.status === 401) {
      throw new Error('Invalid API key. Please check your OpenWeatherMap API key.');
    }
    if (error.response.status === 404) {
      throw new Error('City not found. Please enter a valid city name.');
    }
    if (error.response.status === 429) {
      throw new Error('Too many requests. Please wait a moment and try again.');
    }
    throw new Error(error.response.data?.message || 'Something went wrong. Please try again.');
  }
);

/**
 * Fetch current weather data by city name
 * @param {string} city - City name
 * @param {string} units - 'metric' | 'imperial'
 */
export const getCurrentWeather = async (city, units = 'metric') => {
  const response = await weatherClient.get(ENDPOINTS.currentWeather, {
    params: { q: city, units },
  });
  return response.data;
};

/**
 * Fetch 5-day / 3-hour interval forecast by city name
 * @param {string} city - City name
 * @param {string} units - 'metric' | 'imperial'
 */
export const getForecast = async (city, units = 'metric') => {
  const response = await weatherClient.get(ENDPOINTS.forecast, {
    params: { q: city, units, cnt: 40 },
  });
  return response.data;
};

/**
 * Fetch current weather data by geographic coordinates
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @param {string} units - 'metric' | 'imperial'
 */
export const getWeatherByCoords = async (lat, lon, units = 'metric') => {
  const response = await weatherClient.get(ENDPOINTS.currentWeather, {
    params: { lat, lon, units },
  });
  return response.data;
};

/**
 * Fetch 5-day forecast by coordinates
 */
export const getForecastByCoords = async (lat, lon, units = 'metric') => {
  const response = await weatherClient.get(ENDPOINTS.forecast, {
    params: { lat, lon, units, cnt: 40 },
  });
  return response.data;
};

/**
 * Fetch Air Quality Index by coordinates
 * @param {number} lat
 * @param {number} lon
 */
/**
 * Search cities by name using OWM Geocoding API
 * Returns up to `limit` matching cities worldwide
 * @param {string} query - Partial city name
 * @param {number} limit - Max results (default 8)
 */
export const searchCities = async (query, limit = 8) => {
  if (!query || query.trim().length < 2) return [];
  const response = await weatherClient.get(ENDPOINTS.directGeocode, {
    params: { q: query.trim(), limit },
  });
  return response.data;
};

export const getAirQuality = async (lat, lon) => {
  const response = await weatherClient.get(ENDPOINTS.airPollution, {
    params: { lat, lon },
  });
  return response.data;
};
