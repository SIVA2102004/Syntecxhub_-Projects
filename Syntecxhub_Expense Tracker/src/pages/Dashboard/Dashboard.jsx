import React, { useState, useCallback } from 'react';
import { toast } from 'react-toastify';
import { useExpenses } from '../../hooks/useExpenses';
import SummaryCards from '../../components/SummaryCards/SummaryCards';
import FiltersBar from '../../components/FiltersBar/FiltersBar';
import ExpenseList from '../../components/ExpenseList/ExpenseList';
import ExpenseForm from '../../components/ExpenseForm/ExpenseForm';
import ConfirmDialog from '../../components/ConfirmDialog/ConfirmDialog';
import BudgetModal from '../../components/BudgetModal/BudgetModal';
import Charts from '../../components/Charts/Charts';
import { exportToCSV, downloadPDF } from '../../utils/exportUtils';
import './Dashboard.css';

/**
 * Main dashboard page that assembles all components and manages modal/dialog state.
 */
const Dashboard = () => {
  const {
    expenses,
    filteredExpenses,
    loading,
    searchQuery, setSearchQuery,
    selectedCategory, setSelectedCategory,
    sortOption, setSortOption,
    totalExpenses,
    currentMonthTotal,
    monthlyData,
    categoryData,
    monthlyBudget,
    updateBudget,
    addExpense,
    updateExpense,
    deleteExpense,
  } = useExpenses();

  // ─── Modal / Dialog state ────────────────────────────────────────────────
  const [showForm, setShowForm] = useState(false);
  const [editExpense, setEditExpense] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [showBudget, setShowBudget] = useState(false);

  // ─── Handlers (useCallback to prevent child re-renders) ──────────────────

  const handleAddExpense = useCallback(() => {
    setEditExpense(null);
    setShowForm(true);
  }, []);

  const handleEditExpense = useCallback((expense) => {
    setEditExpense(expense);
    setShowForm(true);
  }, []);

  const handleFormSubmit = useCallback((formData) => {
    if (editExpense) {
      updateExpense(editExpense.id, formData);
    } else {
      addExpense(formData);
    }
  }, [editExpense, addExpense, updateExpense]);

  const handleCloseForm = useCallback(() => {
    setShowForm(false);
    setEditExpense(null);
  }, []);

  const handleDeleteRequest = useCallback((id) => {
    setDeleteId(id);
  }, []);

  const handleConfirmDelete = useCallback(() => {
    if (deleteId) {
      deleteExpense(deleteId);
      setDeleteId(null);
    }
  }, [deleteId, deleteExpense]);

  const handleCancelDelete = useCallback(() => setDeleteId(null), []);

  const handleExportCSV = useCallback(() => {
    if (filteredExpenses.length === 0) {
      toast.error('No expenses to export!');
      return;
    }
    exportToCSV(filteredExpenses);
    toast.success('CSV exported successfully! 📥');
  }, [filteredExpenses]);

  const handleDownloadPDF = useCallback(() => {
    if (filteredExpenses.length === 0) {
      toast.error('No expenses to export!');
      return;
    }
    downloadPDF(filteredExpenses, totalExpenses);
    toast.success('PDF report downloaded! 📄');
  }, [filteredExpenses, totalExpenses]);

  // ─── Loading spinner ──────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="spinner-container">
        <div className="spinner" />
        <p className="spinner-text">Loading your expenses...</p>
      </div>
    );
  }

  return (
    <main className="dashboard">
      <div className="dashboard-container">

        {/* Summary Cards */}
        <SummaryCards
          totalExpenses={totalExpenses}
          currentMonthTotal={currentMonthTotal}
          expenseCount={expenses.length}
          monthlyBudget={monthlyBudget}
          onEditBudget={() => setShowBudget(true)}
        />

        {/* Analytics Charts */}
        <Charts monthlyData={monthlyData} categoryData={categoryData} />

        {/* Filters, Search, Sort */}
        <FiltersBar
          searchQuery={searchQuery}
          onSearch={setSearchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          sortOption={sortOption}
          onSortChange={setSortOption}
          onAddExpense={handleAddExpense}
          onExportCSV={handleExportCSV}
          onDownloadPDF={handleDownloadPDF}
        />

        {/* Expense List */}
        <ExpenseList
          expenses={filteredExpenses}
          allExpenses={expenses}
          onEdit={handleEditExpense}
          onDeleteRequest={handleDeleteRequest}
        />
      </div>

      {/* Modals */}
      {showForm && (
        <ExpenseForm
          onSubmit={handleFormSubmit}
          editExpense={editExpense}
          onClose={handleCloseForm}
        />
      )}

      {deleteId && (
        <ConfirmDialog
          onConfirm={handleConfirmDelete}
          onCancel={handleCancelDelete}
        />
      )}

      {showBudget && (
        <BudgetModal
          currentBudget={monthlyBudget}
          onSave={updateBudget}
          onClose={() => setShowBudget(false)}
        />
      )}
    </main>
  );
};

export default Dashboard;
