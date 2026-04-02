import React, { useMemo } from 'react';
import { Card, CardContent, Typography, Box, Grid } from '@mui/material';
import { useAppContext } from '../hooks/useAppContext';
import { getSpendingByCategory, calculateTotalIncome, calculateTotalExpenses } from '../utils/helpers';
import CategoryIcon from '@mui/icons-material/Category';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import InsightsIcon from '@mui/icons-material/Insights';

export const Insights: React.FC = () => {
  const { transactions } = useAppContext();

  // Calculate insights
  const spendingByCategory = useMemo(() => getSpendingByCategory(transactions), [transactions]);
  const totalIncome = useMemo(() => calculateTotalIncome(transactions), [transactions]);
  const totalExpenses = useMemo(() => calculateTotalExpenses(transactions), [transactions]);

  const highestSpendingCategory = spendingByCategory[0] || { category: 'N/A', amount: 0 };
  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0;
  
  // Calculate monthly average
  const monthlyAverage = useMemo(() => {
    if (transactions.length === 0) return 0;
    const months = new Set(transactions.map(t => t.date.substring(0, 7)));
    return totalExpenses / months.size;
  }, [transactions, totalExpenses]);

  // Generate dynamic insights
  const insights = useMemo(() => {
    const items = [];

    if (highestSpendingCategory.category !== 'N/A') {
      items.push({
        title: 'Highest Spending Category',
        value: `${highestSpendingCategory.category}`,
        description: `$${highestSpendingCategory.amount.toFixed(2)} spent`,
        icon: <CategoryIcon sx={{ fontSize: 40, color: 'warning.main' }} />,
      });
    }

    items.push({
      title: 'Savings Rate',
      value: `${savingsRate.toFixed(1)}%`,
      description: savingsRate >= 20 ? 'Great job!' : 'Consider saving more',
      icon: <AccountBalanceIcon sx={{ fontSize: 40, color: savingsRate >= 20 ? 'success.main' : 'warning.main' }} />,
    });

    items.push({
      title: 'Monthly Average Expenses',
      value: `$${monthlyAverage.toFixed(2)}`,
      description: 'Average per month',
      icon: <InsightsIcon sx={{ fontSize: 40, color: 'primary.main' }} />,
    });

    const incomeVsExpenseRatio = totalIncome > 0 ? (totalExpenses / totalIncome) * 100 : 0;
    items.push({
      title: 'Income vs Expenses',
      value: `${incomeVsExpenseRatio.toFixed(1)}%`,
      description: incomeVsExpenseRatio <= 80 ? 'Healthy ratio' : 'Expenses are high',
      icon: <TrendingUpIcon sx={{ fontSize: 40, color: incomeVsExpenseRatio <= 80 ? 'success.main' : 'error.main' }} />,
    });

    return items;
  }, [highestSpendingCategory, savingsRate, monthlyAverage, totalIncome, totalExpenses]);

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Financial Insights
      </Typography>

      <Grid container spacing={3}>
        {insights.map((insight, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Box sx={{ mr: 2 }}>{insight.icon}</Box>
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      {insight.title}
                    </Typography>
                    <Typography variant="h5" fontWeight="bold">
                      {insight.value}
                    </Typography>
                  </Box>
                </Box>
                <Typography variant="caption" color="text.secondary">
                  {insight.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Additional Analysis */}
      <Box sx={{ mt: 4 }}>
        <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
          Detailed Analysis
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="subtitle1" gutterBottom fontWeight="bold">
                  Top Spending Categories
                </Typography>
                {spendingByCategory.slice(0, 5).map((item, index) => (
                  <Box key={item.category} sx={{ display: 'flex', justifyContent: 'space-between', py: 1 }}>
                    <Typography variant="body2">
                      {index + 1}. {item.category}
                    </Typography>
                    <Typography variant="body2" fontWeight="bold">
                      ${item.amount.toFixed(2)}
                    </Typography>
                  </Box>
                ))}
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="subtitle1" gutterBottom fontWeight="bold">
                  Summary Statistics
                </Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', py: 1 }}>
                  <Typography variant="body2">Total Transactions</Typography>
                  <Typography variant="body2" fontWeight="bold">
                    {transactions.length}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', py: 1 }}>
                  <Typography variant="body2">Total Income</Typography>
                  <Typography variant="body2" fontWeight="bold" color="success.main">
                    ${totalIncome.toFixed(2)}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', py: 1 }}>
                  <Typography variant="body2">Total Expenses</Typography>
                  <Typography variant="body2" fontWeight="bold" color="error.main">
                    ${totalExpenses.toFixed(2)}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', py: 1 }}>
                  <Typography variant="body2">Net Balance</Typography>
                  <Typography
                    variant="body2"
                    fontWeight="bold"
                    color={totalIncome - totalExpenses >= 0 ? 'success.main' : 'error.main'}
                  >
                    ${(totalIncome - totalExpenses).toFixed(2)}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};
