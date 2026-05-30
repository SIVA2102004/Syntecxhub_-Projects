import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { toast } from 'react-toastify';
import { fetchInitialExpenses } from '../services/expenseService';
import { generateId, getMonthKey } from '../utils/helpers';

const STORAGE_KEY = 'expenseiq_expenses';
const BUDGET_KEY = 'expenseiq_budget';

/**
 * Core hook that manages all expense state, CRUD operations,
 * filtering, sorting, and localStorage persistence.
 */
export const useExpenses = () => {
  // ─── State ───────────────────────────────────────────────────────────────
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortOption, setSortOption] = useState('date-desc');
  const [monthlyBudget, setMonthlyBudget] = useState(() => {
    const saved = localStorage.getItem(BUDGET_KEY);
    return saved ? parseFloat(saved) : 0;
  });

  // ─── Refs ─────────────────────────────────────────────────────────────────
  const titleInputRef = useRef(null);

  // ─── Load expenses from mock API / localStorage on mount ─────────────────
  useEffect(() => {
    (async () => {
      try {
        const data = await fetchInitialExpenses();
        setExpenses(data);
      } catch (err) {
        toast.error('Failed to load expenses.');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // ─── Persist expenses to localStorage whenever they change ───────────────
  useEffect(() => {
    if (!loading) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
    }
  }, [expenses, loading]);

  // ─── Persist budget to localStorage ──────────────────────────────────────
  useEffect(() => {
    localStorage.setItem(BUDGET_KEY, String(monthlyBudget));
  }, [monthlyBudget]);

  // ─── Memoised: filtered + sorted expense list ─────────────────────────────
  const filteredExpenses = useMemo(() => {
    let result = [...expenses];

    // Filter by category
    if (selectedCategory !== 'All') {
      result = result.filter((e) => e.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.category.toLowerCase().includes(q)
      );
    }

    // Sort
    result.sort((a, b) => {
      switch (sortOption) {
        case 'date-desc':
          return new Date(b.date) - new Date(a.date);
        case 'date-asc':
          return new Date(a.date) - new Date(b.date);
        case 'amount-desc':
          return b.amount - a.amount;
        case 'amount-asc':
          return a.amount - b.amount;
        case 'title-asc':
          return a.title.localeCompare(b.title);
        default:
          return 0;
      }
    });

    return result;
  }, [expenses, selectedCategory, searchQuery, sortOption]);

  // ─── Memoised: total of all expenses ─────────────────────────────────────
  const totalExpenses = useMemo(
    () => expenses.reduce((sum, e) => sum + e.amount, 0),
    [expenses]
  );

  // ─── Memoised: current month's total ─────────────────────────────────────
  const currentMonthTotal = useMemo(() => {
    const currentMonthKey = getMonthKey(new Date().toISOString());
    return expenses
      .filter((e) => getMonthKey(e.date) === currentMonthKey)
      .reduce((sum, e) => sum + e.amount, 0);
  }, [expenses]);

  // ─── Memoised: expenses grouped by month ─────────────────────────────────
  const monthlyData = useMemo(() => {
    const map = {};
    expenses.forEach((e) => {
      const key = getMonthKey(e.date);
      if (!map[key]) map[key] = 0;
      map[key] += e.amount;
    });
    // Sort months chronologically
    return Object.entries(map)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, total]) => ({ month, total }));
  }, [expenses]);

  // ─── Memoised: category breakdown ────────────────────────────────────────
  const categoryData = useMemo(() => {
    const map = {};
    expenses.forEach((e) => {
      if (!map[e.category]) map[e.category] = 0;
      map[e.category] += e.amount;
    });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [expenses]);

  // ─── CRUD Handlers (useCallback to avoid re-renders in children) ──────────

  const addExpense = useCallback((formData) => {
    const newExpense = {
      ...formData,
      id: generateId(),
      amount: parseFloat(formData.amount),
      createdAt: new Date().toISOString(),
    };
    setExpenses((prev) => [newExpense, ...prev]);
    toast.success('Expense added successfully! 🎉');
  }, []);

  const updateExpense = useCallback((id, formData) => {
    setExpenses((prev) =>
      prev.map((e) =>
        e.id === id
          ? { ...e, ...formData, amount: parseFloat(formData.amount) }
          : e
      )
    );
    toast.success('Expense updated! ✅');
  }, []);

  const deleteExpense = useCallback((id) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
    toast.success('Expense deleted.');
  }, []);

  const updateBudget = useCallback((amount) => {
    setMonthlyBudget(parseFloat(amount) || 0);
    toast.success('Budget updated!');
  }, []);

  return {
    expenses,
    filteredExpenses,
    loading,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    sortOption,
    setSortOption,
    totalExpenses,
    currentMonthTotal,
    monthlyData,
    categoryData,
    monthlyBudget,
    updateBudget,
    addExpense,
    updateExpense,
    deleteExpense,
    titleInputRef,
  };
};
