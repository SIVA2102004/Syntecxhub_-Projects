import { generateId } from '../utils/helpers';

// Mock seed expenses that simulate data from an API response.
// These are used on first load when localStorage is empty.
const SEED_EXPENSES = [
  {
    id: generateId(),
    title: 'Grocery Shopping',
    amount: 1850,
    category: 'Food',
    date: '2026-05-10',
    createdAt: new Date('2026-05-10').toISOString(),
  },
  {
    id: generateId(),
    title: 'Flight to Mumbai',
    amount: 6500,
    category: 'Travel',
    date: '2026-05-12',
    createdAt: new Date('2026-05-12').toISOString(),
  },
  {
    id: generateId(),
    title: 'Amazon Purchase',
    amount: 3200,
    category: 'Shopping',
    date: '2026-05-14',
    createdAt: new Date('2026-05-14').toISOString(),
  },
  {
    id: generateId(),
    title: 'Electricity Bill',
    amount: 2100,
    category: 'Bills',
    date: '2026-05-01',
    createdAt: new Date('2026-05-01').toISOString(),
  },
  {
    id: generateId(),
    title: 'Netflix Subscription',
    amount: 649,
    category: 'Entertainment',
    date: '2026-05-05',
    createdAt: new Date('2026-05-05').toISOString(),
  },
  {
    id: generateId(),
    title: 'Restaurant Dinner',
    amount: 1350,
    category: 'Food',
    date: '2026-05-18',
    createdAt: new Date('2026-05-18').toISOString(),
  },
  {
    id: generateId(),
    title: 'Gym Membership',
    amount: 2500,
    category: 'Others',
    date: '2026-04-01',
    createdAt: new Date('2026-04-01').toISOString(),
  },
  {
    id: generateId(),
    title: 'Uber Ride',
    amount: 320,
    category: 'Travel',
    date: '2026-04-15',
    createdAt: new Date('2026-04-15').toISOString(),
  },
  {
    id: generateId(),
    title: 'Movie Tickets',
    amount: 800,
    category: 'Entertainment',
    date: '2026-04-20',
    createdAt: new Date('2026-04-20').toISOString(),
  },
  {
    id: generateId(),
    title: 'Internet Bill',
    amount: 999,
    category: 'Bills',
    date: '2026-04-05',
    createdAt: new Date('2026-04-05').toISOString(),
  },
];

/**
 * Simulates an async API fetch with a delay.
 * Returns seed expenses if localStorage is empty.
 * @returns {Promise<Array>} list of expense objects
 */
export const fetchInitialExpenses = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const stored = localStorage.getItem('expenseiq_expenses');
      if (stored) {
        resolve(JSON.parse(stored));
      } else {
        resolve(SEED_EXPENSES);
      }
    }, 1200); // Simulated network delay
  });
};
