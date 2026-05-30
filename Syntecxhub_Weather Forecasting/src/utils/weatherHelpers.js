import { WEATHER_ICON_URL } from '../config/api';

/**
 * Get the full URL for a weather icon
 * @param {string} iconCode - OWM icon code (e.g. '01d')
 * @param {string} size - '2x' | '4x'
 */
export const getWeatherIconUrl = (iconCode, size = '2x') => {
  return `${WEATHER_ICON_URL}/${iconCode}@${size}.png`;
};

/**
 * Convert Celsius to Fahrenheit
 */
export const celsiusToFahrenheit = (celsius) => Math.round((celsius * 9) / 5 + 32);

/**
 * Convert Fahrenheit to Celsius
 */
export const fahrenheitToCelsius = (fahrenheit) => Math.round(((fahrenheit - 32) * 5) / 9);

/**
 * Format temperature with unit symbol
 * @param {number} temp - Temperature value
 * @param {string} unit - 'metric' | 'imperial'
 */
export const formatTemp = (temp, unit = 'metric') => {
  const rounded = Math.round(temp);
  return unit === 'imperial' ? `${celsiusToFahrenheit(rounded)}°F` : `${rounded}°C`;
};

/**
 * Format wind speed with unit
 * @param {number} speed - Speed in m/s (OWM always returns m/s for metric)
 * @param {string} unit - 'metric' | 'imperial'
 */
export const formatWindSpeed = (speed, unit = 'metric') => {
  if (unit === 'imperial') {
    return `${Math.round(speed * 2.237)} mph`;
  }
  return `${Math.round(speed * 3.6)} km/h`;
};

/**
 * Get wind direction as compass string
 * @param {number} deg - Wind degree
 */
export const getWindDirection = (deg) => {
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return directions[Math.round(deg / 45) % 8];
};

/**
 * Get AQI label and color based on index value
 * @param {number} aqi - 1-5 AQI index from OWM
 */
export const getAQIInfo = (aqi) => {
  const levels = {
    1: { label: 'Good', color: '#22c55e', bg: 'rgba(34,197,94,0.15)', percent: 20 },
    2: { label: 'Fair', color: '#84cc16', bg: 'rgba(132,204,22,0.15)', percent: 40 },
    3: { label: 'Moderate', color: '#eab308', bg: 'rgba(234,179,8,0.15)', percent: 60 },
    4: { label: 'Poor', color: '#f97316', bg: 'rgba(249,115,22,0.15)', percent: 80 },
    5: { label: 'Very Poor', color: '#ef4444', bg: 'rgba(239,68,68,0.15)', percent: 100 },
  };
  return levels[aqi] || levels[1];
};

/**
 * Get background gradient class based on weather condition
 * @param {string} condition - OWM weather main (e.g. 'Clear', 'Rain')
 * @param {string} icon - OWM icon code (used to detect day/night)
 */
export const getWeatherGradient = (condition, icon = '01d') => {
  const isNight = icon?.endsWith('n');

  if (isNight) {
    return 'bg-night';
  }

  const gradients = {
    Clear: 'bg-clear',
    Clouds: 'bg-cloudy',
    Rain: 'bg-rainy',
    Drizzle: 'bg-rainy',
    Thunderstorm: 'bg-storm',
    Snow: 'bg-snow',
    Mist: 'bg-mist',
    Fog: 'bg-mist',
    Haze: 'bg-mist',
    Dust: 'bg-mist',
    Smoke: 'bg-mist',
    Tornado: 'bg-storm',
  };

  return gradients[condition] || 'bg-clear';
};

/**
 * Get weather emoji for quick display
 */
export const getWeatherEmoji = (condition) => {
  const emojis = {
    Clear: '☀️',
    Clouds: '☁️',
    Rain: '🌧️',
    Drizzle: '🌦️',
    Thunderstorm: '⛈️',
    Snow: '❄️',
    Mist: '🌫️',
    Fog: '🌫️',
    Haze: '🌫️',
  };
  return emojis[condition] || '🌤️';
};

/**
 * Group 3-hour forecast items into daily summaries
 * @param {Array} list - OWM forecast list
 */
export const groupForecastByDay = (list = []) => {
  const groups = {};

  list.forEach((item) => {
    const date = new Date(item.dt * 1000).toDateString();
    if (!groups[date]) {
      groups[date] = {
        dt: item.dt,
        temps: [],
        icons: [],
        conditions: [],
        humidity: [],
        wind: [],
      };
    }
    groups[date].temps.push(item.main.temp);
    groups[date].icons.push(item.weather[0].icon);
    groups[date].conditions.push(item.weather[0].main);
    groups[date].humidity.push(item.main.humidity);
    groups[date].wind.push(item.wind.speed);
  });

  return Object.values(groups).map((day) => ({
    dt: day.dt,
    tempMax: Math.round(Math.max(...day.temps)),
    tempMin: Math.round(Math.min(...day.temps)),
    icon: day.icons[Math.floor(day.icons.length / 2)], // midday icon
    condition: day.conditions[Math.floor(day.conditions.length / 2)],
    humidity: Math.round(day.humidity.reduce((a, b) => a + b, 0) / day.humidity.length),
    wind: Math.round(day.wind.reduce((a, b) => a + b, 0) / day.wind.length),
  }));
};

/**
 * Get UV index description
 */
export const getUVDescription = (uvi) => {
  if (uvi <= 2) return { label: 'Low', color: '#22c55e' };
  if (uvi <= 5) return { label: 'Moderate', color: '#eab308' };
  if (uvi <= 7) return { label: 'High', color: '#f97316' };
  if (uvi <= 10) return { label: 'Very High', color: '#ef4444' };
  return { label: 'Extreme', color: '#9333ea' };
};

/**
 * Format visibility in km
 */
export const formatVisibility = (meters) => {
  if (!meters) return 'N/A';
  return meters >= 1000 ? `${(meters / 1000).toFixed(1)} km` : `${meters} m`;
};

/**
 * Convert pressure from hPa to various units
 */
export const formatPressure = (hpa) => `${hpa} hPa`;
