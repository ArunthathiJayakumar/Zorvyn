export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  category: string;
  type: TransactionType;
  description: string;
}

export interface Filters {
  type: 'all' | 'income' | 'expense';
  category: string;
  search: string;
}

export type Role = 'admin' | 'viewer';

export type ThemeMode = 'light' | 'dark';

export interface AppState {
  transactions: Transaction[];
  filters: Filters;
  role: Role;
  theme: ThemeMode;
}

export interface AppContextType extends AppState {
  // Transaction actions
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  editTransaction: (id: string, transaction: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  
  // Filter actions
  setFilters: (filters: Partial<Filters>) => void;
  clearFilters: () => void;
  
  // Role actions
  setRole: (role: Role) => void;
  
  // Theme actions
  toggleTheme: () => void;
}

export const CATEGORIES = {
  income: ['Salary', 'Freelance', 'Investments', 'Gifts', 'Other'],
  expense: ['Food', 'Transport', 'Entertainment', 'Shopping', 'Bills', 'Healthcare', 'Education', 'Other']
};
