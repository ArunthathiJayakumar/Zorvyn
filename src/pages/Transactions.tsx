import React, { useState, useMemo } from 'react';
import { Box, Typography, Button, Grid } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { TransactionFilters } from '../components/transactions/TransactionFilters';
import { TransactionTable } from '../components/transactions/TransactionTable';
import { TransactionDialog } from '../components/transactions/TransactionDialog';
import { EmptyState } from '../components/common/EmptyState';
import { useAppContext } from '../hooks/useAppContext';
import { Transaction } from '../types';

export const Transactions: React.FC = () => {
  const { transactions, filters, addTransaction, editTransaction, role } = useAppContext();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  // Filter transactions
  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      const matchesType = filters.type === 'all' || t.type === filters.type;
      const matchesCategory = !filters.category || t.category === filters.category;
      const matchesSearch =
        !filters.search ||
        t.description.toLowerCase().includes(filters.search.toLowerCase());
      return matchesType && matchesCategory && matchesSearch;
    });
  }, [transactions, filters]);

  const handleAddNew = () => {
    setEditingTransaction(null);
    setDialogOpen(true);
  };

  const handleEdit = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setDialogOpen(true);
  };

  const handleSubmit = (data: Omit<Transaction, 'id'>) => {
    if (editingTransaction) {
      editTransaction(editingTransaction.id, data);
    } else {
      addTransaction(data);
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">Transactions</Typography>
        {role === 'admin' && (
          <Button variant="contained" startIcon={<AddIcon />} onClick={handleAddNew}>
            Add Transaction
          </Button>
        )}
      </Box>

      <TransactionFilters />

      {filteredTransactions.length === 0 ? (
        <EmptyState
          title="No Transactions Found"
          message={
            filters.search || filters.type !== 'all' || filters.category
              ? 'Try adjusting your filters'
              : role === 'admin'
              ? 'Start by adding your first transaction'
              : 'No transactions available'
          }
        />
      ) : (
        <TransactionTable transactions={filteredTransactions} onEdit={handleEdit} />
      )}

      <TransactionDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingTransaction}
      />
    </Box>
  );
};
