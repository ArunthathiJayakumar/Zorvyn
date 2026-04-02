import { Transaction } from '../types';

const generateId = () => Math.random().toString(36).substr(2, 9);

export const mockTransactions: Transaction[] = [
  // Income transactions
  { id: generateId(), date: '2024-01-05', amount: 5000, category: 'Salary', type: 'income', description: 'Monthly salary' },
  { id: generateId(), date: '2024-01-15', amount: 800, category: 'Freelance', type: 'income', description: 'Website project' },
  { id: generateId(), date: '2024-01-20', amount: 200, category: 'Investments', type: 'income', description: 'Dividend payment' },
  { id: generateId(), date: '2024-02-05', amount: 5000, category: 'Salary', type: 'income', description: 'Monthly salary' },
  { id: generateId(), date: '2024-02-18', amount: 1200, category: 'Freelance', type: 'income', description: 'Mobile app design' },
  { id: generateId(), date: '2024-02-25', amount: 150, category: 'Gifts', type: 'income', description: 'Birthday gift' },
  { id: generateId(), date: '2024-03-05', amount: 5000, category: 'Salary', type: 'income', description: 'Monthly salary' },
  { id: generateId(), date: '2024-03-10', amount: 600, category: 'Freelance', type: 'income', description: 'Logo design' },
  { id: generateId(), date: '2024-03-22', amount: 300, category: 'Investments', type: 'income', description: 'Stock dividends' },
  
  // Expense transactions - Food
  { id: generateId(), date: '2024-01-03', amount: 120, category: 'Food', type: 'expense', description: 'Grocery shopping' },
  { id: generateId(), date: '2024-01-08', amount: 45, category: 'Food', type: 'expense', description: 'Restaurant dinner' },
  { id: generateId(), date: '2024-01-15', amount: 80, category: 'Food', type: 'expense', description: 'Grocery shopping' },
  { id: generateId(), date: '2024-01-22', amount: 60, category: 'Food', type: 'expense', description: 'Coffee shop' },
  { id: generateId(), date: '2024-02-02', amount: 150, category: 'Food', type: 'expense', description: 'Grocery shopping' },
  { id: generateId(), date: '2024-02-10', amount: 55, category: 'Food', type: 'expense', description: 'Restaurant lunch' },
  { id: generateId(), date: '2024-02-18', amount: 90, category: 'Food', type: 'expense', description: 'Grocery shopping' },
  { id: generateId(), date: '2024-03-01', amount: 130, category: 'Food', type: 'expense', description: 'Grocery shopping' },
  { id: generateId(), date: '2024-03-12', amount: 70, category: 'Food', type: 'expense', description: 'Restaurant dinner' },
  
  // Expense transactions - Transport
  { id: generateId(), date: '2024-01-10', amount: 50, category: 'Transport', type: 'expense', description: 'Gas' },
  { id: generateId(), date: '2024-01-25', amount: 30, category: 'Transport', type: 'expense', description: 'Uber rides' },
  { id: generateId(), date: '2024-02-08', amount: 45, category: 'Transport', type: 'expense', description: 'Gas' },
  { id: generateId(), date: '2024-02-20', amount: 25, category: 'Transport', type: 'expense', description: 'Metro card' },
  { id: generateId(), date: '2024-03-05', amount: 55, category: 'Transport', type: 'expense', description: 'Gas' },
  { id: generateId(), date: '2024-03-15', amount: 40, category: 'Transport', type: 'expense', description: 'Uber rides' },
  
  // Expense transactions - Entertainment
  { id: generateId(), date: '2024-01-12', amount: 100, category: 'Entertainment', type: 'expense', description: 'Movie tickets' },
  { id: generateId(), date: '2024-01-28', amount: 80, category: 'Entertainment', type: 'expense', description: 'Concert tickets' },
  { id: generateId(), date: '2024-02-14', amount: 150, category: 'Entertainment', type: 'expense', description: 'Valentine dinner show' },
  { id: generateId(), date: '2024-02-22', amount: 60, category: 'Entertainment', type: 'expense', description: 'Streaming subscriptions' },
  { id: generateId(), date: '2024-03-08', amount: 90, category: 'Entertainment', type: 'expense', description: 'Gaming purchase' },
  
  // Expense transactions - Shopping
  { id: generateId(), date: '2024-01-18', amount: 200, category: 'Shopping', type: 'expense', description: 'Clothes' },
  { id: generateId(), date: '2024-02-05', amount: 350, category: 'Shopping', type: 'expense', description: 'Electronics' },
  { id: generateId(), date: '2024-02-28', amount: 180, category: 'Shopping', type: 'expense', description: 'Home decor' },
  { id: generateId(), date: '2024-03-10', amount: 250, category: 'Shopping', type: 'expense', description: 'New shoes' },
  
  // Expense transactions - Bills
  { id: generateId(), date: '2024-01-30', amount: 120, category: 'Bills', type: 'expense', description: 'Electricity bill' },
  { id: generateId(), date: '2024-01-30', amount: 80, category: 'Bills', type: 'expense', description: 'Internet bill' },
  { id: generateId(), date: '2024-02-28', amount: 130, category: 'Bills', type: 'expense', description: 'Electricity bill' },
  { id: generateId(), date: '2024-02-28', amount: 80, category: 'Bills', type: 'expense', description: 'Internet bill' },
  { id: generateId(), date: '2024-03-30', amount: 110, category: 'Bills', type: 'expense', description: 'Electricity bill' },
  { id: generateId(), date: '2024-03-30', amount: 80, category: 'Bills', type: 'expense', description: 'Internet bill' },
  
  // Expense transactions - Healthcare
  { id: generateId(), date: '2024-01-20', amount: 150, category: 'Healthcare', type: 'expense', description: 'Doctor visit' },
  { id: generateId(), date: '2024-02-15', amount: 80, category: 'Healthcare', type: 'expense', description: 'Pharmacy' },
  { id: generateId(), date: '2024-03-18', amount: 200, category: 'Healthcare', type: 'expense', description: 'Dental checkup' },
  
  // Expense transactions - Education
  { id: generateId(), date: '2024-01-08', amount: 300, category: 'Education', type: 'expense', description: 'Online course' },
  { id: generateId(), date: '2024-02-12', amount: 50, category: 'Education', type: 'expense', description: 'Books' },
  { id: generateId(), date: '2024-03-20', amount: 400, category: 'Education', type: 'expense', description: 'Workshop registration' },
];
