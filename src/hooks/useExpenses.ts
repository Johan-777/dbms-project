import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Expense, ExpenseWithCategory, ExpenseFilters } from '../types';

export function useExpenses() {
  const [expenses, setExpenses] = useState<ExpenseWithCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchExpenses = async (filters?: ExpenseFilters) => {
    try {
      setLoading(true);
      let query = supabase
        .from('expenses')
        .select(`
          *,
          categories (
            id,
            name,
            color
          )
        `)
        .order('expense_date', { ascending: false });

      if (filters?.dateRange) {
        query = query
          .gte('expense_date', filters.dateRange.start)
          .lte('expense_date', filters.dateRange.end);
      }

      if (filters?.categoryIds?.length) {
        query = query.in('category_id', filters.categoryIds);
      }

      if (filters?.minAmount !== undefined) {
        query = query.gte('amount', filters.minAmount);
      }

      if (filters?.maxAmount !== undefined) {
        query = query.lte('amount', filters.maxAmount);
      }

      if (filters?.search) {
        query = query.ilike('description', `%${filters.search}%`);
      }

      const { data, error } = await query;

      if (error) throw error;
      setExpenses(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const createExpense = async (expense: Omit<Expense, 'id' | 'created_at' | 'user_id'>) => {
    try {
      const { data, error } = await supabase
        .from('expenses')
        .insert([expense])
        .select(`
          *,
          categories (
            id,
            name,
            color
          )
        `);

      if (error) throw error;
      if (data?.[0]) {
        setExpenses(prev => [data[0], ...prev]);
      }
      return { data, error: null };
    } catch (err) {
      return { data: null, error: err instanceof Error ? err.message : 'Failed to create expense' };
    }
  };

  const updateExpense = async (id: string, updates: Partial<Expense>) => {
    try {
      const { data, error } = await supabase
        .from('expenses')
        .update(updates)
        .eq('id', id)
        .select(`
          *,
          categories (
            id,
            name,
            color
          )
        `);

      if (error) throw error;
      if (data?.[0]) {
        setExpenses(prev => prev.map(expense => 
          expense.id === id ? data[0] : expense
        ));
      }
      return { data, error: null };
    } catch (err) {
      return { data: null, error: err instanceof Error ? err.message : 'Failed to update expense' };
    }
  };

  const deleteExpense = async (id: string) => {
    try {
      const { error } = await supabase
        .from('expenses')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setExpenses(prev => prev.filter(expense => expense.id !== id));
      return { error: null };
    } catch (err) {
      return { error: err instanceof Error ? err.message : 'Failed to delete expense' };
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  return {
    expenses,
    loading,
    error,
    fetchExpenses,
    createExpense,
    updateExpense,
    deleteExpense,
  };
}