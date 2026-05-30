/**
 * useLocalStorage Hook
 * 
 * A generic custom hook that syncs React state with localStorage.
 * Automatically persists data on state changes and loads saved data on mount.
 * 
 * @param {string} key - The localStorage key to store/retrieve data
 * @param {*} defaultValue - The default value if no data exists in localStorage
 * @returns {[*, Function]} - A stateful value and a function to update it
 */
import { useState, useEffect } from 'react';

const useLocalStorage = (key, defaultValue) => {
  // Initialize state with value from localStorage or default
  const [value, setValue] = useState(() => {
    try {
      const storedValue = localStorage.getItem(key);
      // Parse the stored JSON value, or return the default
      return storedValue ? JSON.parse(storedValue) : defaultValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return defaultValue;
    }
  });

  // Sync state changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error writing to localStorage key "${key}":`, error);
    }
  }, [key, value]);

  return [value, setValue];
};

export default useLocalStorage;
