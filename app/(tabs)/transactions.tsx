import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack } from 'expo-router';
import { ArrowUpRight, ArrowDownLeft, Calendar, Filter } from 'lucide-react-native';
import { Card } from '@/components/Card';
import { theme } from '@/constants/theme';

interface Transaction {
  id: string;
  type: 'deposit' | 'withdrawal' | 'transfer';
  amount: number;
  description: string;
  date: string;
  status: 'completed' | 'pending' | 'failed';
  goalName?: string;
  category: string;
}

const mockTransactions: Transaction[] = [
  {
    id: '1',
    type: 'deposit',
    amount: 15000,
    description: 'Monthly Remittance',
    date: '2025-01-20',
    status: 'completed',
    category: 'remittance',
  },
  {
    id: '2',
    type: 'withdrawal',
    amount: 3000,
    description: 'Electricity Bill Payment',
    date: '2025-01-19',
    status: 'completed',
    goalName: 'Electricity Bill',
    category: 'utilities',
  },
  {
    id: '3',
    type: 'withdrawal',
    amount: 1500,
    description: 'Grocery Shopping',
    date: '2025-01-18',
    status: 'completed',
    goalName: "Maria's Allowance",
    category: 'food',
  },
  {
    id: '4',
    type: 'transfer',
    amount: 2000,
    description: 'Emergency Fund Transfer',
    date: '2025-01-17',
    status: 'completed',
    goalName: 'Emergency Fund',
    category: 'savings',
  },
  {
    id: '5',
    type: 'withdrawal',
    amount: 800,
    description: 'Phone Bill Payment',
    date: '2025-01-16',
    status: 'pending',
    goalName: 'Phone Bill',
    category: 'utilities',
  },
];

export default function TransactionsScreen() {
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'year'>('month');

  const formatCurrency = (amount: number) => {
    return `₱${amount.toLocaleString()}`;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getTransactionIcon = (type: Transaction['type']) => {
    switch (type) {
      case 'deposit':
        return <ArrowDownLeft size={20} color={theme.colors.secondary} />;
      case 'withdrawal':
        return <ArrowUpRight size={20} color={theme.colors.danger} />;
      case 'transfer':
        return <ArrowUpRight size={20} color={theme.colors.primary} />;
      default:
        return <ArrowUpRight size={20} color={theme.colors.gray500} />;
    }
  };

  const getStatusColor = (status: Transaction['status']) => {
    switch (status) {
      case 'completed':
        return theme.colors.secondary;
      case 'pending':
        return theme.colors.warning;
      case 'failed':
        return theme.colors.danger;
      default:
        return theme.colors.gray500;
    }
  };

  const totalIncome = mockTransactions
    .filter(t => t.type === 'deposit' && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = mockTransactions
    .filter(t => (t.type === 'withdrawal' || t.type === 'transfer') && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <>
      <Stack.Screen 
        options={{ 
          title: 'Transactions',
          headerStyle: { backgroundColor: theme.colors.primary },
          headerTintColor: theme.colors.white,
          headerTitleStyle: { fontWeight: theme.fontWeight.bold },
        }} 
      />
      <SafeAreaView style={styles.container}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Summary Card */}
          <Card style={styles.summaryCard}>
            <View style={styles.summaryHeader}>
              <Text style={styles.summaryTitle}>This Month</Text>
              <TouchableOpacity style={styles.filterButton}>
                <Filter size={16} color={theme.colors.primary} />
              </TouchableOpacity>
            </View>
            
            <View style={styles.summaryStats}>
              <View style={styles.summaryItem}>
                <Text style={styles.summaryLabel}>Income</Text>
                <Text style={[styles.summaryAmount, { color: theme.colors.secondary }]}>
                  +{formatCurrency(totalIncome)}
                </Text>
              </View>
              <View style={styles.summaryItem}>
                <Text style={styles.summaryLabel}>Expenses</Text>
                <Text style={[styles.summaryAmount, { color: theme.colors.danger }]}>
                  -{formatCurrency(totalExpenses)}
                </Text>
              </View>
            </View>
            
            <View style={styles.netAmount}>
              <Text style={styles.netLabel}>Net Amount</Text>
              <Text style={[
                styles.netValue,
                { color: totalIncome - totalExpenses >= 0 ? theme.colors.secondary : theme.colors.danger }
              ]}>
                {totalIncome - totalExpenses >= 0 ? '+' : ''}{formatCurrency(totalIncome - totalExpenses)}
              </Text>
            </View>
          </Card>

          {/* Period Filter */}
          <View style={styles.periodFilter}>
            {['week', 'month', 'year'].map((period) => (
              <TouchableOpacity
                key={period}
                style={[
                  styles.periodTab,
                  selectedPeriod === period && styles.activePeriodTab,
                ]}
                onPress={() => setSelectedPeriod(period as any)}
              >
                <Text
                  style={[
                    styles.periodTabText,
                    selectedPeriod === period && styles.activePeriodTabText,
                  ]}
                >
                  {period.charAt(0).toUpperCase() + period.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Transactions List */}
          <View style={styles.transactionsList}>
            <Text style={styles.sectionTitle}>Recent Transactions</Text>
            
            {mockTransactions.map((transaction) => (
              <TouchableOpacity key={transaction.id} style={styles.transactionCard}>
                <View style={styles.transactionIcon}>
                  {getTransactionIcon(transaction.type)}
                </View>
                
                <View style={styles.transactionInfo}>
                  <Text style={styles.transactionDescription}>
                    {transaction.description}
                  </Text>
                  <View style={styles.transactionMeta}>
                    <Calendar size={12} color={theme.colors.textLight} />
                    <Text style={styles.transactionDate}>
                      {formatDate(transaction.date)}
                    </Text>
                    {transaction.goalName && (
                      <>
                        <Text style={styles.metaSeparator}>•</Text>
                        <Text style={styles.goalName}>{transaction.goalName}</Text>
                      </>
                    )}
                  </View>
                </View>
                
                <View style={styles.transactionRight}>
                  <Text style={[
                    styles.transactionAmount,
                    {
                      color: transaction.type === 'deposit' 
                        ? theme.colors.secondary 
                        : theme.colors.text
                    }
                  ]}>
                    {transaction.type === 'deposit' ? '+' : '-'}{formatCurrency(transaction.amount)}
                  </Text>
                  <View style={[
                    styles.statusDot,
                    { backgroundColor: getStatusColor(transaction.status) }
                  ]} />
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Categories Summary */}
          <Card style={styles.categoriesCard}>
            <Text style={styles.categoriesTitle}>Spending by Category</Text>
            <View style={styles.categories}>
              <View style={styles.categoryItem}>
                <View style={[styles.categoryDot, { backgroundColor: theme.colors.warning }]} />
                <Text style={styles.categoryName}>Utilities</Text>
                <Text style={styles.categoryAmount}>₱3,800</Text>
              </View>
              <View style={styles.categoryItem}>
                <View style={[styles.categoryDot, { backgroundColor: theme.colors.secondary }]} />
                <Text style={styles.categoryName}>Food</Text>
                <Text style={styles.categoryAmount}>₱1,500</Text>
              </View>
              <View style={styles.categoryItem}>
                <View style={[styles.categoryDot, { backgroundColor: theme.colors.primary }]} />
                <Text style={styles.categoryName}>Savings</Text>
                <Text style={styles.categoryAmount}>₱2,000</Text>
              </View>
            </View>
          </Card>
        </ScrollView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollView: {
    flex: 1,
  },
  summaryCard: {
    margin: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  summaryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  summaryTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.text,
  },
  filterButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: theme.colors.gray100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.lg,
  },
  summaryItem: {
    flex: 1,
  },
  summaryLabel: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textLight,
    marginBottom: theme.spacing.xs,
  },
  summaryAmount: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
  },
  netAmount: {
    borderTopWidth: 1,
    borderTopColor: theme.colors.gray200,
    paddingTop: theme.spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  netLabel: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.text,
  },
  netValue: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
  },
  periodFilter: {
    flexDirection: 'row',
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
    gap: theme.spacing.sm,
  },
  periodTab: {
    flex: 1,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.gray100,
    alignItems: 'center',
  },
  activePeriodTab: {
    backgroundColor: theme.colors.primary,
  },
  periodTabText: {
    fontSize: theme.fontSize.sm,
    fontWeight: theme.fontWeight.medium,
    color: theme.colors.textLight,
  },
  activePeriodTabText: {
    color: theme.colors.white,
  },
  transactionsList: {
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  transactionCard: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.gray100,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.md,
  },
  transactionInfo: {
    flex: 1,
  },
  transactionDescription: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.medium,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  transactionMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  transactionDate: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textLight,
  },
  metaSeparator: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textLight,
  },
  goalName: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.primary,
    fontWeight: theme.fontWeight.medium,
  },
  transactionRight: {
    alignItems: 'flex-end',
  },
  transactionAmount: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.bold,
    marginBottom: theme.spacing.xs,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  categoriesCard: {
    margin: theme.spacing.lg,
    marginTop: 0,
  },
  categoriesTitle: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  categories: {
    gap: theme.spacing.sm,
  },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.xs,
  },
  categoryDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: theme.spacing.sm,
  },
  categoryName: {
    flex: 1,
    fontSize: theme.fontSize.sm,
    color: theme.colors.text,
  },
  categoryAmount: {
    fontSize: theme.fontSize.sm,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.text,
  },
});