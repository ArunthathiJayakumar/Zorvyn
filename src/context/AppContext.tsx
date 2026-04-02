import React, { createContext, useReducer, useEffect, ReactNode } from 'react';
import { Transaction, Filters, Role, ThemeMode, AppContextType, AppState } from '../types';
import { mockTransactions } from '../data/mockData';

type Action =
  | { type: 'ADD_TRANSACTION'; payload: Omit<Transaction, 'id'> }
  | { type: 'EDIT_TRANSACTION'; payload: { id: string; transaction: Partial<Transaction> } }
  | { type: 'DELETE_TRANSACTION'; payload: string }
  | { type: 'SET_FILTERS'; payload: Partial<Filters> }
  | { type: 'CLEAR_FILTERS' }
  | { type: 'SET_ROLE'; payload: Role }
  | { type: 'TOGGLE_THEME' };

const initialState: AppState = {
  transactions: [],
  filters: {
    type: 'all',
    category: '',
    search: '',
  },
  role: 'admin',
  theme: 'light',
};

const loadFromStorage = <T,>(key: string, defaultValue: T): T => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error('Error loading from localStorage:', error);
    return defaultValue;
  }
};

const saveToStorage = (key: string, value: any) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

const appReducer = (state: AppState, action: Action): AppState => {
  switch (action.type) {
    case 'ADD_TRANSACTION':
      const newTransaction: Transaction = {
        ...action.payload,
        id: Math.random().toString(36).substr(2, 9),
      };
      return { ...state, transactions: [...state.transactions, newTransaction] };
    
    case 'EDIT_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          t.id === action.payload.id ? { ...t, ...action.payload.transaction } : t
        ),
      };
    
    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.payload),
      };
    
    case 'SET_FILTERS':
      return { ...state, filters: { ...state.filters, ...action.payload } };
    
    case 'CLEAR_FILTERS':
      return { ...state, filters: initialState.filters };
    
    case 'SET_ROLE':
      return { ...state, role: action.payload };
    
    case 'TOGGLE_THEME':
      return { ...state, theme: state.theme === 'light' ? 'dark' : 'light' };
    
    default:
      return state;
  }
};

export const AppContext = createContext<AppContextType | undefined>(undefined);

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState, (initial) => ({
    ...initial,
    transactions: loadFromStorage('transactions', mockTransactions),
    theme: loadFromStorage('theme', 'light'),
    role: loadFromStorage('role', 'admin'),
  }));

  // Persist transactions to localStorage
  useEffect(() => {
    saveToStorage('transactions', state.transactions);
  }, [state.transactions]);

  // Persist theme to localStorage
  useEffect(() => {
    saveToStorage('theme', state.theme);
  }, [state.theme]);

  // Persist role to sessionStorage
  useEffect(() => {
    sessionStorage.setItem('role', state.role);
  }, [state.role]);

  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    dispatch({ type: 'ADD_TRANSACTION', payload: transaction });
  };

  const editTransaction = (id: string, transaction: Partial<Transaction>) => {
    dispatch({ type: 'EDIT_TRANSACTION', payload: { id, transaction } });
  };

  const deleteTransaction = (id: string) => {
    dispatch({ type: 'DELETE_TRANSACTION', payload: id });
  };

  const setFilters = (filters: Partial<Filters>) => {
    dispatch({ type: 'SET_FILTERS', payload: filters });
  };

  const clearFilters = () => {
    dispatch({ type: 'CLEAR_FILTERS' });
  };

  const setRole = (role: Role) => {
    dispatch({ type: 'SET_ROLE', payload: role });
  };

  const toggleTheme = () => {
    dispatch({ type: 'TOGGLE_THEME' });
  };

  return (
    <AppContext.Provider
      value={{
        ...state,
        addTransaction,
        editTransaction,
        deleteTransaction,
        setFilters,
        clearFilters,
        setRole,
        toggleTheme,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
