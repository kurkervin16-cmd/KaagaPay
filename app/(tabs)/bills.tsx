import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack } from 'expo-router';
import { Search, Filter, Plus, Calendar, Zap, Wifi, Phone, Droplets } from 'lucide-react-native';
import { Card } from '@/components/Card';
import { theme } from '@/constants/theme';

interface Bill {
  id: string;
  name: string;
  amount: number;
  dueDate: string;
  status: 'paid' | 'pending' | 'overdue';
  category: 'utilities' | 'internet' | 'phone' | 'water';
  icon: React.ReactNode;
}

const mockBills: Bill[] = [
  {
    id: '1',
    name: 'Electricity Bill',
    amount: 3000,
    dueDate: '2025-01-26',
    status: 'pending',
    category: 'utilities',
    icon: <Zap size={24} color={theme.colors.warning} />,
  },
  {
    id: '2',
    name: 'Internet Bill',
    amount: 1500,
    dueDate: '2025-01-28',
    status: 'paid',
    category: 'internet',
    icon: <Wifi size={24} color={theme.colors.primary} />,
  },
  {
    id: '3',
    name: 'Phone Bill',
    amount: 800,
    dueDate: '2025-01-30',
    status: 'pending',
    category: 'phone',
    icon: <Phone size={24} color={theme.colors.secondary} />,
  },
  {
    id: '4',
    name: 'Water Bill',
    amount: 1200,
    dueDate: '2025-02-02',
    status: 'pending',
    category: 'water',
    icon: <Droplets size={24} color={theme.colors.primary} />,
  },
];

export default function BillsScreen() {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'pending' | 'paid' | 'overdue'>('all');

  const formatCurrency = (amount: number) => {
    return `₱${amount.toLocaleString()}`;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const getDaysUntilDue = (dateString: string) => {
    const today = new Date();
    const dueDate = new Date(dateString);
    const diffTime = dueDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getStatusColor = (status: Bill['status']) => {
    switch (status) {
      case 'paid':
        return theme.colors.secondary;
      case 'pending':
        return theme.colors.warning;
      case 'overdue':
        return theme.colors.danger;
      default:
        return theme.colors.gray500;
    }
  };

  const filteredBills = mockBills.filter(bill => 
    selectedFilter === 'all' || bill.status === selectedFilter
  );

  const totalPending = mockBills
    .filter(bill => bill.status === 'pending')
    .reduce((sum, bill) => sum + bill.amount, 0);

  return (
    <>
      <Stack.Screen 
        options={{ 
          title: 'Bills',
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
              <Text style={styles.summaryTitle}>Bills Overview</Text>
              <TouchableOpacity style={styles.addButton}>
                <Plus size={20} color={theme.colors.primary} />
              </TouchableOpacity>
            </View>
            
            <View style={styles.summaryStats}>
              <View style={styles.summaryItem}>
                <Text style={styles.summaryLabel}>Total Pending</Text>
                <Text style={styles.summaryAmount}>{formatCurrency(totalPending)}</Text>
              </View>
              <View style={styles.summaryItem}>
                <Text style={styles.summaryLabel}>Due This Week</Text>
                <Text style={styles.summaryCount}>3</Text>
              </View>
            </View>
          </Card>

          {/* Filter Tabs */}
          <View style={styles.filterContainer}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.filterTabs}>
                {['all', 'pending', 'paid', 'overdue'].map((filter) => (
                  <TouchableOpacity
                    key={filter}
                    style={[
                      styles.filterTab,
                      selectedFilter === filter && styles.activeFilterTab,
                    ]}
                    onPress={() => setSelectedFilter(filter as any)}
                  >
                    <Text
                      style={[
                        styles.filterTabText,
                        selectedFilter === filter && styles.activeFilterTabText,
                      ]}
                    >
                      {filter.charAt(0).toUpperCase() + filter.slice(1)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
          </View>

          {/* Bills List */}
          <View style={styles.billsList}>
            {filteredBills.map((bill) => {
              const daysUntilDue = getDaysUntilDue(bill.dueDate);
              
              return (
                <TouchableOpacity key={bill.id} style={styles.billCard}>
                  <View style={styles.billIcon}>
                    {bill.icon}
                  </View>
                  
                  <View style={styles.billInfo}>
                    <Text style={styles.billName}>{bill.name}</Text>
                    <View style={styles.billMeta}>
                      <Calendar size={14} color={theme.colors.textLight} />
                      <Text style={styles.billDueDate}>
                        Due {formatDate(bill.dueDate)}
                        {daysUntilDue <= 3 && daysUntilDue > 0 && (
                          <Text style={styles.urgentText}> • {daysUntilDue} days left</Text>
                        )}
                      </Text>
                    </View>
                  </View>
                  
                  <View style={styles.billRight}>
                    <Text style={styles.billAmount}>{formatCurrency(bill.amount)}</Text>
                    <View style={[styles.statusBadge, { backgroundColor: getStatusColor(bill.status) }]}>
                      <Text style={styles.statusText}>
                        {bill.status.charAt(0).toUpperCase() + bill.status.slice(1)}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Quick Actions */}
          <Card style={styles.quickActionsCard}>
            <Text style={styles.quickActionsTitle}>Quick Actions</Text>
            <View style={styles.quickActions}>
              <TouchableOpacity style={styles.quickAction}>
                <View style={styles.quickActionIcon}>
                  <Search size={20} color={theme.colors.primary} />
                </View>
                <Text style={styles.quickActionText}>Search Bills</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.quickAction}>
                <View style={styles.quickActionIcon}>
                  <Calendar size={20} color={theme.colors.secondary} />
                </View>
                <Text style={styles.quickActionText}>Schedule Payment</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.quickAction}>
                <View style={styles.quickActionIcon}>
                  <Filter size={20} color={theme.colors.warning} />
                </View>
                <Text style={styles.quickActionText}>Filter & Sort</Text>
              </TouchableOpacity>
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
  addButton: {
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
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.text,
  },
  summaryCount: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.text,
  },
  filterContainer: {
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  filterTabs: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  filterTab: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.gray100,
  },
  activeFilterTab: {
    backgroundColor: theme.colors.primary,
  },
  filterTabText: {
    fontSize: theme.fontSize.sm,
    fontWeight: theme.fontWeight.medium,
    color: theme.colors.textLight,
  },
  activeFilterTabText: {
    color: theme.colors.white,
  },
  billsList: {
    paddingHorizontal: theme.spacing.lg,
    gap: theme.spacing.sm,
  },
  billCard: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  billIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.gray100,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.md,
  },
  billInfo: {
    flex: 1,
  },
  billName: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  billMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  billDueDate: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textLight,
  },
  urgentText: {
    color: theme.colors.danger,
    fontWeight: theme.fontWeight.medium,
  },
  billRight: {
    alignItems: 'flex-end',
  },
  billAmount: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  statusBadge: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 2,
    borderRadius: theme.borderRadius.sm,
  },
  statusText: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.white,
    fontWeight: theme.fontWeight.medium,
  },
  quickActionsCard: {
    margin: theme.spacing.lg,
    marginTop: theme.spacing.lg,
  },
  quickActionsTitle: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  quickAction: {
    alignItems: 'center',
    flex: 1,
  },
  quickActionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.gray100,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.xs,
  },
  quickActionText: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textLight,
    textAlign: 'center',
  },
});