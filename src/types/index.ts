export interface Category {
  id: string;
  name: string;
  description: string | null;
  color: string;
  created_at: string;
}

export interface Expense {
  id: string;
  amount: number;
  description: string;
  category_id: string | null;
  expense_date: string;
  user_id: string | null;
  created_at: string;
  categories?: Category;
}

export interface ExpenseWithCategory extends Expense {
  categories: Category;
}

export interface ExpenseSummary {
  totalExpenses: number;
  totalAmount: number;
  categoryBreakdown: {
    category: string;
    amount: number;
    count: number;
    color: string;
  }[];
}

export interface DateRange {
  start: string;
  end: string;
}

export interface ExpenseFilters {
  dateRange?: DateRange;
  categoryIds?: string[];
  minAmount?: number;
  maxAmount?: number;
  search?: string;
}