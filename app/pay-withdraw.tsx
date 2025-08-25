import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack, router } from 'expo-router';
import { Check, Zap, DollarSign, Shield } from 'lucide-react-native';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { theme } from '@/constants/theme';


interface Goal {
  id: string;
  name: string;
  icon: string;
  currentAmount: number;
  targetAmount: number;
  available: number;
}

const mockGoals: Goal[] = [
  {
    id: '1',
    name: "Maria's Allowance",
    icon: 'money',
    currentAmount: 4500,
    targetAmount: 8000,
    available: 4500,
  },
  {
    id: '2',
    name: 'Electricity Bill',
    icon: 'zap',
    currentAmount: 3000,
    targetAmount: 3000,
    available: 3000,
  },
  {
    id: '3',
    name: 'Emergency Fund',
    icon: 'shield',
    currentAmount: 13000,
    targetAmount: 15000,
    available: 13000,
  },
];

export default function PayWithdrawScreen() {
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null);
  const [step, setStep] = useState<'select' | 'confirm'>('select');

  const formatCurrency = (amount: number) => {
    return `₱${amount.toLocaleString()}`;
  };

  const handleGoalSelect = (goal: Goal) => {
    setSelectedGoal(goal);
  };

  const handleContinue = () => {
    if (!selectedGoal) {
      Alert.alert('Error', 'Please select a goal to continue');
      return;
    }
    setStep('confirm');
  };

  const handleConfirm = () => {
    Alert.alert(
      'Payment Initiated',
      `Payment from ${selectedGoal?.name} has been initiated successfully.`,
      [
        {
          text: 'OK',
          onPress: () => router.back(),
        },
      ]
    );
  };

  if (step === 'confirm') {
    return (
      <>
        <Stack.Screen 
          options={{ 
            title: 'Confirm Payment',
            headerStyle: { backgroundColor: theme.colors.white },
            headerTintColor: theme.colors.text,
            headerTitleStyle: { fontWeight: theme.fontWeight.bold },
          }} 
        />
        <SafeAreaView style={styles.container}>
          <ScrollView style={styles.scrollView}>
            <Card style={styles.confirmCard}>
              <View style={styles.confirmHeader}>
                <View style={styles.confirmIconContainer}>
                  {selectedGoal?.icon === 'zap' && <Zap size={32} color={theme.colors.warning} />}
                  {selectedGoal?.icon === 'money' && <DollarSign size={32} color={theme.colors.secondary} />}
                  {selectedGoal?.icon === 'shield' && <Shield size={32} color={theme.colors.primary} />}
                </View>
                <Text style={styles.confirmTitle}>Payment Confirmation</Text>
              </View>
              
              <View style={styles.confirmDetails}>
                <Text style={styles.confirmLabel}>From Goal</Text>
                <Text style={styles.confirmValue}>{selectedGoal?.name}</Text>
                
                <Text style={styles.confirmLabel}>Available Amount</Text>
                <Text style={styles.confirmAmount}>
                  {formatCurrency(selectedGoal?.available || 0)}
                </Text>
                
                <Text style={styles.confirmLabel}>Payment Method</Text>
                <Text style={styles.confirmValue}>BPI Account Transfer</Text>
              </View>
            </Card>
            
            <View style={styles.buttonContainer}>
              <Button
                title="Confirm Payment"
                onPress={handleConfirm}
                style={styles.confirmButton}
              />
              <Button
                title="Cancel"
                onPress={() => setStep('select')}
                variant="outline"
                style={styles.cancelButton}
              />
            </View>
          </ScrollView>
        </SafeAreaView>
      </>
    );
  }

  return (
    <>
      <Stack.Screen 
        options={{ 
          title: 'Pay & Withdraw',
          headerStyle: { backgroundColor: theme.colors.white },
          headerTintColor: theme.colors.text,
          headerTitleStyle: { fontWeight: theme.fontWeight.bold },
        }} 
      />
      <SafeAreaView style={styles.container}>
        <ScrollView style={styles.scrollView}>
          <View style={styles.header}>
            <Text style={styles.title}>Select Goal</Text>
            <Text style={styles.subtitle}>Choose which goal you want to use funds from</Text>
          </View>
          
          <View style={styles.goalsList}>
            {mockGoals.map((goal) => (
              <TouchableOpacity
                key={goal.id}
                style={[
                  styles.goalCard,
                  selectedGoal?.id === goal.id && styles.selectedGoalCard,
                ]}
                onPress={() => handleGoalSelect(goal)}
              >
                <View style={styles.goalHeader}>
                  <View style={styles.goalIconContainer}>
                    {goal.icon === 'zap' && <Zap size={24} color={theme.colors.warning} />}
                    {goal.icon === 'money' && <DollarSign size={24} color={theme.colors.secondary} />}
                    {goal.icon === 'shield' && <Shield size={24} color={theme.colors.primary} />}
                  </View>
                  {selectedGoal?.id === goal.id && (
                    <View style={styles.checkIcon}>
                      <Check size={16} color={theme.colors.white} />
                    </View>
                  )}
                </View>
                
                <Text style={styles.goalName}>{goal.name}</Text>
                <Text style={styles.availableAmount}>
                  {formatCurrency(goal.available)} available
                </Text>
                <Text style={styles.totalAmount}>
                  of {formatCurrency(goal.targetAmount)} total
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          
          <View style={styles.buttonContainer}>
            <Button
              title="Continue"
              onPress={handleContinue}
              disabled={!selectedGoal}
              style={styles.continueButton}
            />
          </View>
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
  header: {
    padding: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
  },
  title: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    fontSize: theme.fontSize.md,
    color: theme.colors.textLight,
    lineHeight: 22,
  },
  goalsList: {
    paddingHorizontal: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  goalCard: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.lg,
    borderWidth: 2,
    borderColor: 'transparent',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  selectedGoalCard: {
    borderColor: theme.colors.primary,
    backgroundColor: '#F0F8FF',
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.md,
  },
  goalIcon: {
    fontSize: 32,
  },
  checkIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  goalName: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  availableAmount: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.secondary,
    marginBottom: theme.spacing.xs,
  },
  totalAmount: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textLight,
  },
  buttonContainer: {
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  continueButton: {
    marginTop: theme.spacing.md,
  },
  confirmCard: {
    margin: theme.spacing.lg,
  },
  confirmHeader: {
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  confirmIcon: {
    fontSize: 48,
    marginBottom: theme.spacing.md,
  },
  confirmTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.text,
  },
  confirmDetails: {
    gap: theme.spacing.md,
  },
  confirmLabel: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textLight,
    marginBottom: theme.spacing.xs,
  },
  confirmValue: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.text,
  },
  confirmAmount: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.secondary,
  },
  confirmButton: {
    backgroundColor: theme.colors.secondary,
  },
  cancelButton: {
    borderColor: theme.colors.textLight,
  },
  goalIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.gray100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: theme.colors.gray100,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.md,
  },
});