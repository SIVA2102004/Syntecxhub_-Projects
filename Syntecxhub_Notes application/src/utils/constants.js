/* ==========================================================================
   Constants — constants.js
   Shared application-wide constants for the Notes app.
   ========================================================================== */

/**
 * NOTE_COLORS
 * Available accent colors for note cards.
 * Each entry has a human-readable `name` and a CSS-ready `hex` value.
 * "Default" uses 'transparent' so the card inherits the surface background.
 */
export const NOTE_COLORS = [
  { name: 'Default', hex: 'transparent' },
  { name: 'Coral', hex: '#ff6b6b' },
  { name: 'Sky', hex: '#4ecdc4' },
  { name: 'Mint', hex: '#2ecc71' },
  { name: 'Lavender', hex: '#a29bfe' },
  { name: 'Gold', hex: '#feca57' },
  { name: 'Rose', hex: '#fd79a8' },
  { name: 'Ocean', hex: '#0984e3' },
];

/**
 * CATEGORIES
 * Predefined category labels.  "All" is a virtual filter
 * (not stored on individual notes).
 */
export const CATEGORIES = [
  'All',
  'Work',
  'Personal',
  'Ideas',
  'Study',
  'Health',
  'Finance',
  'Other',
];

/**
 * Validation limits — used by the note form to cap input length.
 */
export const MAX_TITLE_LENGTH = 100;
export const MAX_CONTENT_LENGTH = 5000;

/**
 * DEFAULT_NOTE
 * Template object used when creating a brand-new note.
 * `id`, `createdAt`, and `updatedAt` are populated at creation time.
 */
export const DEFAULT_NOTE = {
  id: '',
  title: '',
  content: '',
  color: 'transparent',
  category: 'Other',
  isPinned: false,
  isFavorite: false,
  isArchived: false,
  createdAt: '',
  updatedAt: '',
};
