import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.warn('Supabase environment variables are not configured. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env file.');
}

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseKey || 'placeholder-key'
);

export type Database = {
  public: {
    Tables: {
      categories: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          color: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string | null;
          color?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string | null;
          color?: string;
          created_at?: string;
        };
      };
      expenses: {
        Row: {
          id: string;
          amount: number;
          description: string;
          category_id: string | null;
          expense_date: string;
          user_id: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          amount: number;
          description: string;
          category_id?: string | null;
          expense_date?: string;
          user_id?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          amount?: number;
          description?: string;
          category_id?: string | null;
          expense_date?: string;
          user_id?: string | null;
          created_at?: string;
        };
      };
    };
  };
};