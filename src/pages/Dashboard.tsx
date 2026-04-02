import React, { useMemo } from 'react';
import { Grid, Typography, Box } from '@mui/material';
import { SummaryCard } from '../components/dashboard/SummaryCard';
import { BalanceTrendChart } from '../components/dashboard/BalanceTrendChart';
import { SpendingBreakdown } from '../components/dashboard/SpendingBreakdown';
import { useAppContext } from '../hooks/useAppContext';
import { calculateTotalBalance, calculateTotalIncome, calculateTotalExpenses, groupTransactionsByMonth, getSpendingByCategory } from '../utils/helpers';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';

export const Dashboard: React.FC = () => {
  const { transactions } = useAppContext();

  // Calculate summary data
  const totalBalance = useMemo(() => calculateTotalBalance(transactions), [transactions]);
  const totalIncome = useMemo(() => calculateTotalIncome(transactions), [transactions]);
  const totalExpenses = useMemo(() => calculateTotalExpenses(transactions), [transactions]);

  // Prepare balance trend data
  const balanceTrendData = useMemo(() => {
    const grouped = groupTransactionsByMonth(transactions);
    let cumulativeBalance = 0;
    
    return Object.entries(grouped)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, trans]) => {
        const monthIncome = trans.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
        const monthExpenses = trans.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
        cumulativeBalance += monthIncome - monthExpenses;
        
        return {
          month: new Date(month).toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
          balance: cumulativeBalance,
          income: monthIncome,
          expenses: monthExpenses,
        };
      });
  }, [transactions]);

  // Prepare spending breakdown data
  const spendingData = useMemo(() => {
    const spending = getSpendingByCategory(transactions);
    return spending.map(item => ({
      name: item.category,
      value: item.amount,
    }));
  }, [transactions]);

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Financial Overview
      </Typography>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={4}>
          <SummaryCard
            title="Total Balance"
            amount={totalBalance}
            icon={<AccountBalanceIcon />}
            color={totalBalance >= 0 ? 'success' : 'error'}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <SummaryCard
            title="Total Income"
            amount={totalIncome}
            icon={<TrendingUpIcon />}
            color="success"
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <SummaryCard
            title="Total Expenses"
            amount={totalExpenses}
            icon={<TrendingDownIcon />}
            color="error"
          />
        </Grid>
      </Grid>

      {/* Charts */}
      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <BalanceTrendChart data={balanceTrendData} />
        </Grid>
        <Grid item xs={12} lg={4}>
          <SpendingBreakdown data={spendingData} />
        </Grid>
      </Grid>
    </Box>
  );
};
