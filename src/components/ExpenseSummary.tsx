import React, { useMemo } from 'react';
import { ExpenseWithCategory } from '../types';
import { TrendingUp, Calendar, PieChart } from 'lucide-react';

interface ExpenseSummaryProps {
  expenses: ExpenseWithCategory[];
}

export function ExpenseSummary({ expenses }: ExpenseSummaryProps) {
  const summary = useMemo(() => {
    const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    const thisMonth = new Date();
    thisMonth.setDate(1);
    
    const monthlyExpenses = expenses.filter(
      expense => new Date(expense.expense_date) >= thisMonth
    );
    const monthlyTotal = monthlyExpenses.reduce((sum, expense) => sum + expense.amount, 0);
    
    const categoryBreakdown = expenses.reduce((acc, expense) => {
      const categoryName = expense.categories?.name || 'Uncategorized';
      const categoryColor = expense.categories?.color || '#6B7280';
      
      if (!acc[categoryName]) {
        acc[categoryName] = { amount: 0, count: 0, color: categoryColor };
      }
      
      acc[categoryName].amount += expense.amount;
      acc[categoryName].count += 1;
      
      return acc;
    }, {} as Record<string, { amount: number; count: number; color: string }>);
    
    return {
      total,
      monthlyTotal,
      count: expenses.length,
      categoryBreakdown: Object.entries(categoryBreakdown)
        .map(([name, data]) => ({ name, ...data }))
        .sort((a, b) => b.amount - a.amount)
    };
  }, [expenses]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
      {/* Total Expenses */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-4">
          <div className="bg-blue-100 p-3 rounded-lg">
            <TrendingUp className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600">Total Expenses</p>
            <p className="text-2xl font-bold text-gray-900">{formatCurrency(summary.total)}</p>
          </div>
        </div>
      </div>

      {/* This Month */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-4">
          <div className="bg-green-100 p-3 rounded-lg">
            <Calendar className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600">This Month</p>
            <p className="text-2xl font-bold text-gray-900">{formatCurrency(summary.monthlyTotal)}</p>
          </div>
        </div>
      </div>

      {/* Total Transactions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-4">
          <div className="bg-purple-100 p-3 rounded-lg">
            <PieChart className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600">Total Transactions</p>
            <p className="text-2xl font-bold text-gray-900">{summary.count}</p>
          </div>
        </div>
      </div>

      {/* Category Breakdown */}
      {summary.categoryBreakdown.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 lg:col-span-3">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Spending by Category</h3>
          <div className="space-y-3">
            {summary.categoryBreakdown.map((category) => {
              const percentage = summary.total > 0 ? (category.amount / summary.total) * 100 : 0;
              
              return (
                <div key={category.name}>
                  <div className="flex justify-between items-center mb-1">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: category.color }}
                      />
                      <span className="text-sm font-medium text-gray-900">{category.name}</span>
                      <span className="text-xs text-gray-500">({category.count} transactions)</span>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-medium text-gray-900">
                        {formatCurrency(category.amount)}
                      </span>
                      <span className="text-xs text-gray-500 ml-2">
                        {percentage.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all duration-300"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: category.color
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}