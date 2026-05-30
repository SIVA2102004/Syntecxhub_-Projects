// Category configuration: icons (emoji) and colors for each expense category
export const CATEGORIES = {
  Food: { icon: '🍔', color: '#FF6B6B', bg: 'rgba(255,107,107,0.12)' },
  Travel: { icon: '✈️', color: '#4ECDC4', bg: 'rgba(78,205,196,0.12)' },
  Shopping: { icon: '🛍️', color: '#A78BFA', bg: 'rgba(167,139,250,0.12)' },
  Bills: { icon: '📄', color: '#F59E0B', bg: 'rgba(245,158,11,0.12)' },
  Entertainment: { icon: '🎬', color: '#EC4899', bg: 'rgba(236,72,153,0.12)' },
  Others: { icon: '📦', color: '#6EE7B7', bg: 'rgba(110,231,183,0.12)' },
};

// All possible sort options
export const SORT_OPTIONS = [
  { value: 'date-desc', label: 'Date (Newest First)' },
  { value: 'date-asc', label: 'Date (Oldest First)' },
  { value: 'amount-desc', label: 'Amount (High → Low)' },
  { value: 'amount-asc', label: 'Amount (Low → High)' },
  { value: 'title-asc', label: 'Title (A → Z)' },
];

// Format currency (INR by default, adjust as needed)
export const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);

// Format date string to readable form
export const formatDate = (dateStr) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
};

// Generate a random UUID
export const generateId = () => `exp-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

// Get month key (e.g. "2024-05") from date string
export const getMonthKey = (dateStr) => {
  const date = new Date(dateStr);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
};

// Get human-readable month label
export const getMonthLabel = (monthKey) => {
  const [year, month] = monthKey.split('-');
  const date = new Date(year, parseInt(month) - 1, 1);
  return date.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
};
