import { useState, useCallback } from 'react';

/**
 * Custom hook wrapping the Geolocation API
 */
export const useGeolocation = () => {
  const [location, setLocation] = useState({ lat: null, lon: null });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        });
        setLoading(false);
      },
      (err) => {
        const messages = {
          1: 'Location access denied. Please allow location permission.',
          2: 'Location unavailable. Please try again.',
          3: 'Location request timed out.',
        };
        setError(messages[err.code] || 'Could not get your location.');
        setLoading(false);
      },
      { timeout: 10000, maximumAge: 60000 }
    );
  }, []);

  return { location, loading, error, getLocation };
};
