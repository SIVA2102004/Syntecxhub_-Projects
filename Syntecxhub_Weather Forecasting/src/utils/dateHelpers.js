import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import localizedFormat from 'dayjs/plugin/localizedFormat';

dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(localizedFormat);

/**
 * Format a Unix timestamp to a readable date string
 * @param {number} timestamp - Unix timestamp (seconds)
 * @param {number} timezoneOffset - Offset in seconds from UTC
 * @param {string} format - dayjs format string
 */
export const formatDate = (timestamp, timezoneOffset = 0, format = 'ddd, MMM D') => {
  return dayjs.unix(timestamp).utcOffset(timezoneOffset / 60).format(format);
};

/**
 * Format Unix timestamp to time only (e.g., "6:45 AM")
 */
export const formatTime = (timestamp, timezoneOffset = 0) => {
  return dayjs.unix(timestamp).utcOffset(timezoneOffset / 60).format('h:mm A');
};

/**
 * Format Unix timestamp to full date + time
 */
export const formatDateTime = (timestamp, timezoneOffset = 0) => {
  return dayjs.unix(timestamp).utcOffset(timezoneOffset / 60).format('ddd, MMM D • h:mm A');
};

/**
 * Get current local time for a timezone offset
 */
export const getCurrentLocalTime = (timezoneOffset = 0) => {
  return dayjs().utcOffset(timezoneOffset / 60).format('h:mm A');
};

/**
 * Get current local date
 */
export const getCurrentLocalDate = (timezoneOffset = 0) => {
  return dayjs().utcOffset(timezoneOffset / 60).format('dddd, MMMM D, YYYY');
};

/**
 * Get day abbreviation from Unix timestamp
 */
export const getDayAbbr = (timestamp, timezoneOffset = 0) => {
  return dayjs.unix(timestamp).utcOffset(timezoneOffset / 60).format('ddd');
};

/**
 * Get hour from Unix timestamp
 */
export const getHour = (timestamp, timezoneOffset = 0) => {
  return dayjs.unix(timestamp).utcOffset(timezoneOffset / 60).format('h A');
};

/**
 * Check if a timestamp is today
 */
export const isToday = (timestamp, timezoneOffset = 0) => {
  const itemDate = dayjs.unix(timestamp).utcOffset(timezoneOffset / 60).format('YYYY-MM-DD');
  const today = dayjs().utcOffset(timezoneOffset / 60).format('YYYY-MM-DD');
  return itemDate === today;
};
