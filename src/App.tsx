import React, { useState, useEffect } from 'react';
import { useAuth } from './hooks/useAuth';
import { useExpenses } from './hooks/useExpenses';
import { AuthForm } from './components/AuthForm';
import { Layout } from './components/Layout';
import { ExpenseForm } from './components/ExpenseForm';
import { ExpenseList } from './components/ExpenseList';
import { ExpenseFiltersComponent } from './components/ExpenseFilters';
import { ExpenseSummary } from './components/ExpenseSummary';
import { ExpenseWithCategory, ExpenseFilters } from './types';
import { Plus, RefreshCw } from 'lucide-react';

function App() {
  const { user, loading: authLoading } = useAuth();
  const { 
    expenses, 
    loading: expensesLoading, 
    fetchExpenses, 
    createExpense, 
    updateExpense, 
    deleteExpense 
  } = useExpenses();
  
  const [showForm, setShowForm] = useState(false);
  const [editingExpense, setEditingExpense] = useState<ExpenseWithCategory | null>(null);
  const [filters, setFilters] = useState<ExpenseFilters>({});
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (user) {
      fetchExpenses(filters);
    }
  }, [filters, user]);

  const handleSaveExpense = async (expenseData: any) => {
    if (editingExpense) {
      return await updateExpense(editingExpense.id, expenseData);
    } else {
      return await createExpense(expenseData);
    }
  };

  const handleEditExpense = (expense: ExpenseWithCategory) => {
    setEditingExpense(expense);
    setShowForm(true);
  };

  const handleDeleteExpense = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      await deleteExpense(id);
    }
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingExpense(null);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchExpenses(filters);
    setRefreshing(false);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <AuthForm />;
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Expense Dashboard</h1>
            <p className="text-gray-600">Track and manage your spending</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-medium transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Expense
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <ExpenseSummary expenses={expenses} />

        {/* Filters */}
        <ExpenseFiltersComponent filters={filters} onFiltersChange={setFilters} />

        {/* Expense List */}
        <ExpenseList
          expenses={expenses}
          loading={expensesLoading}
          onEdit={handleEditExpense}
          onDelete={handleDeleteExpense}
        />

        {/* Expense Form Modal */}
        {showForm && (
          <ExpenseForm
            expense={editingExpense}
            onSave={handleSaveExpense}
            onCancel={handleCloseForm}
          />
        )}
      </div>
    </Layout>
  );
}

export default App;