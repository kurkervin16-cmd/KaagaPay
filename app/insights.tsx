import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack } from 'expo-router';
import { TrendingUp, TrendingDown, DollarSign, PieChart } from 'lucide-react-native';
import { Card } from '@/components/Card';
import { theme } from '@/constants/theme';

interface SpendingCategory {
  name: string;
  amount: number;
  percentage: number;
  color: string;
  icon: string;
}

const mockSpendingData: SpendingCategory[] = [
  { name: 'Utilities', amount: 4099, percentage: 56, color: theme.colors.warning, icon: '⚡' },
  { name: 'Food', amount: 2000, percentage: 27, color: theme.colors.secondary, icon: '🍽️' },
  { name: 'Transportation', amount: 800, percentage: 11, color: theme.colors.primary, icon: '🚗' },
  { name: 'Healthcare', amount: 401, percentage: 6, color: theme.colors.danger, icon: '🏥' },
];

export default function InsightsScreen() {
  const [selectedPeriod, setSelectedPeriod] = useState<'Week' | 'Month' | 'Year'>('Month');

  const formatCurrency = (amount: number) => {
    return `₱${amount.toLocaleString()}`;
  };

  const totalIncome = 10000;
  const totalExpenses = 7300;
  const savingsRate = 27.0;
  const savedAmount = 2700;

  const incomeChange = 5.3;
  const expenseChange = -4.8;

  return (
    <>
      <Stack.Screen 
        options={{ 
          title: 'Financial Insights',
          headerStyle: { backgroundColor: theme.colors.white },
          headerTintColor: theme.colors.text,
          headerTitleStyle: { fontWeight: theme.fontWeight.bold },
        }} 
      />
      <SafeAreaView style={styles.container}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Period Filter */}
          <View style={styles.periodFilter}>
            {(['Week', 'Month', 'Year'] as const).map((period) => (
              <TouchableOpacity
                key={period}
                style={[
                  styles.periodTab,
                  selectedPeriod === period && styles.activePeriodTab,
                ]}
                onPress={() => setSelectedPeriod(period)}
              >
                <Text
                  style={[
                    styles.periodTabText,
                    selectedPeriod === period && styles.activePeriodTabText,
                  ]}
                >
                  {period}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Income & Expenses Overview */}
          <View style={styles.overviewContainer}>
            <Card style={styles.overviewCard}>
              <View style={styles.overviewHeader}>
                <TrendingUp size={20} color={theme.colors.secondary} />
                <Text style={styles.overviewLabel}>Income</Text>
              </View>
              <Text style={styles.overviewAmount}>{formatCurrency(totalIncome)}</Text>
              <View style={styles.changeContainer}>
                <Text style={[styles.changeText, { color: theme.colors.secondary }]}>
                  +{incomeChange}% from last month
                </Text>
              </View>
            </Card>

            <Card style={styles.overviewCard}>
              <View style={styles.overviewHeader}>
                <TrendingDown size={20} color={theme.colors.danger} />
                <Text style={styles.overviewLabel}>Expenses</Text>
              </View>
              <Text style={styles.overviewAmount}>{formatCurrency(totalExpenses)}</Text>
              <View style={styles.changeContainer}>
                <Text style={[styles.changeText, { color: theme.colors.secondary }]}>
                  {expenseChange}% from last month
                </Text>
              </View>
            </Card>
          </View>

          {/* Savings Rate */}
          <Card style={styles.savingsCard}>
            <View style={styles.savingsHeader}>
              <DollarSign size={24} color={theme.colors.primary} />
              <Text style={styles.savingsTitle}>Savings Rate</Text>
            </View>
            
            <Text style={styles.savingsRate}>{savingsRate}%</Text>
            <Text style={styles.savingsAmount}>{formatCurrency(savedAmount)} saved this month</Text>
            
            <View style={styles.savingsBar}>
              <View 
                style={[
                  styles.savingsProgress, 
                  { width: `${savingsRate}%`, backgroundColor: theme.colors.primary }
                ]} 
              />
            </View>
          </Card>

          {/* Spending Breakdown */}
          <Card style={styles.spendingCard}>
            <View style={styles.spendingHeader}>
              <PieChart size={20} color={theme.colors.text} />
              <Text style={styles.spendingTitle}>Spending Breakdown</Text>
            </View>
            
            <View style={styles.spendingList}>
              {mockSpendingData.map((category, index) => (
                <View key={index} style={styles.categoryRow}>
                  <View style={styles.categoryInfo}>
                    <Text style={styles.categoryIcon}>{category.icon}</Text>
                    <Text style={styles.categoryName}>{category.name}</Text>
                  </View>
                  
                  <View style={styles.categoryStats}>
                    <Text style={styles.categoryAmount}>{formatCurrency(category.amount)}</Text>
                    <Text style={styles.categoryPercentage}>{category.percentage}%</Text>
                  </View>
                </View>
              ))}
            </View>
          </Card>

          {/* Financial Health Score */}
          <Card style={styles.healthCard}>
            <Text style={styles.healthTitle}>Financial Health Score</Text>
            <View style={styles.healthScore}>
              <Text style={styles.scoreNumber}>85</Text>
              <Text style={styles.scoreLabel}>Good</Text>
            </View>
            
            <View style={styles.healthMetrics}>
              <View style={styles.healthMetric}>
                <Text style={styles.metricLabel}>Emergency Fund</Text>
                <Text style={styles.metricValue}>3.2 months</Text>
                <View style={[styles.metricBar, { backgroundColor: theme.colors.gray200 }]}>
                  <View style={[styles.metricProgress, { width: '65%', backgroundColor: theme.colors.secondary }]} />
                </View>
              </View>
              
              <View style={styles.healthMetric}>
                <Text style={styles.metricLabel}>Debt-to-Income</Text>
                <Text style={styles.metricValue}>12%</Text>
                <View style={[styles.metricBar, { backgroundColor: theme.colors.gray200 }]}>
                  <View style={[styles.metricProgress, { width: '12%', backgroundColor: theme.colors.secondary }]} />
                </View>
              </View>
              
              <View style={styles.healthMetric}>
                <Text style={styles.metricLabel}>Savings Rate</Text>
                <Text style={styles.metricValue}>27%</Text>
                <View style={[styles.metricBar, { backgroundColor: theme.colors.gray200 }]}>
                  <View style={[styles.metricProgress, { width: '27%', backgroundColor: theme.colors.primary }]} />
                </View>
              </View>
            </View>
          </Card>

          {/* AI Recommendations */}
          <Card style={styles.recommendationsCard}>
            <Text style={styles.recommendationsTitle}>💡 AI Recommendations</Text>
            
            <View style={styles.recommendationsList}>
              <View style={styles.recommendation}>
                <Text style={styles.recommendationText}>
                  Consider reducing utility expenses by 10% to increase your savings rate to 30%.
                </Text>
              </View>
              
              <View style={styles.recommendation}>
                <Text style={styles.recommendationText}>
                  Your emergency fund is growing well. Aim for 6 months of expenses for optimal security.
                </Text>
              </View>
              
              <View style={styles.recommendation}>
                <Text style={styles.recommendationText}>
                  Food expenses are within healthy limits. Great job maintaining a balanced budget!
                </Text>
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
  periodFilter: {
    flexDirection: 'row',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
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
  overviewContainer: {
    flexDirection: 'row',
    paddingHorizontal: theme.spacing.lg,
    gap: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  overviewCard: {
    flex: 1,
    padding: theme.spacing.md,
  },
  overviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
    marginBottom: theme.spacing.sm,
  },
  overviewLabel: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textLight,
  },
  overviewAmount: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  changeContainer: {
    marginTop: theme.spacing.xs,
  },
  changeText: {
    fontSize: theme.fontSize.xs,
    fontWeight: theme.fontWeight.medium,
  },
  savingsCard: {
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    alignItems: 'center',
    padding: theme.spacing.lg,
  },
  savingsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.md,
  },
  savingsTitle: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.text,
  },
  savingsRate: {
    fontSize: theme.fontSize.xxxl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.primary,
    marginBottom: theme.spacing.xs,
  },
  savingsAmount: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textLight,
    marginBottom: theme.spacing.lg,
  },
  savingsBar: {
    width: '100%',
    height: 8,
    backgroundColor: theme.colors.gray200,
    borderRadius: 4,
    overflow: 'hidden',
  },
  savingsProgress: {
    height: '100%',
    borderRadius: 4,
  },
  spendingCard: {
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  spendingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.lg,
  },
  spendingTitle: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.text,
  },
  spendingList: {
    gap: theme.spacing.md,
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  categoryIcon: {
    fontSize: 20,
    marginRight: theme.spacing.sm,
  },
  categoryName: {
    fontSize: theme.fontSize.md,
    color: theme.colors.text,
  },
  categoryStats: {
    alignItems: 'flex-end',
  },
  categoryAmount: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.text,
  },
  categoryPercentage: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textLight,
  },
  healthCard: {
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  healthTitle: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.text,
    marginBottom: theme.spacing.lg,
  },
  healthScore: {
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  scoreNumber: {
    fontSize: theme.fontSize.xxxl + 8,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.secondary,
  },
  scoreLabel: {
    fontSize: theme.fontSize.md,
    color: theme.colors.textLight,
  },
  healthMetrics: {
    gap: theme.spacing.lg,
  },
  healthMetric: {
    gap: theme.spacing.xs,
  },
  metricLabel: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textLight,
  },
  metricValue: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.text,
  },
  metricBar: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  metricProgress: {
    height: '100%',
    borderRadius: 3,
  },
  recommendationsCard: {
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  recommendationsTitle: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  recommendationsList: {
    gap: theme.spacing.md,
  },
  recommendation: {
    padding: theme.spacing.md,
    backgroundColor: theme.colors.gray100,
    borderRadius: theme.borderRadius.sm,
    borderLeftWidth: 3,
    borderLeftColor: theme.colors.primary,
  },
  recommendationText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.text,
    lineHeight: 20,
  },
});