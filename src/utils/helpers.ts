import { format, parseISO, getMonth, getYear, differenceInDays } from 'date-fns';

export const formatDate = (dateString: string): string => {
  try {
    return format(parseISO(dateString), 'MMM dd, yyyy');
  } catch (error) {
    return dateString;
  }
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export const formatShortDate = (dateString: string): string => {
  try {
    return format(parseISO(dateString), 'MMM dd');
  } catch (error) {
    return dateString;
  }
};

export const getMonthName = (month: number): string => {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  return months[month] || '';
};

export const calculateTotalBalance = (transactions: any[]): number => {
  return transactions.reduce((acc, t) => {
    return t.type === 'income' ? acc + t.amount : acc - t.amount;
  }, 0);
};

export const calculateTotalIncome = (transactions: any[]): number => {
  return transactions
    .filter((t) => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);
};

export const calculateTotalExpenses = (transactions: any[]): number => {
  return transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);
};

export const groupTransactionsByMonth = (transactions: any[]) => {
  const grouped: { [key: string]: any[] } = {};
  
  transactions.forEach((transaction) => {
    const monthKey = format(parseISO(transaction.date), 'yyyy-MM');
    if (!grouped[monthKey]) {
      grouped[monthKey] = [];
    }
    grouped[monthKey].push(transaction);
  });
  
  return grouped;
};

export const getSpendingByCategory = (transactions: any[]) => {
  const spending: { [key: string]: number } = {};
  
  transactions
    .filter((t) => t.type === 'expense')
    .forEach((t) => {
      spending[t.category] = (spending[t.category] || 0) + t.amount;
    });
  
  return Object.entries(spending)
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount);
};
