import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack, router } from 'expo-router';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { theme } from '@/constants/theme';

interface GoalIcon {
  id: string;
  emoji: string;
  label: string;
}

const goalIcons: GoalIcon[] = [
  { id: 'money', emoji: '💰', label: 'Money' },
  { id: 'utilities', emoji: '⚡', label: 'Utilities' },
  { id: 'education', emoji: '📚', label: 'Education' },
  { id: 'healthcare', emoji: '🏥', label: 'Healthcare' },
  { id: 'housing', emoji: '🏠', label: 'Housing' },
  { id: 'food', emoji: '🍽️', label: 'Food' },
  { id: 'transportation', emoji: '🚗', label: 'Transportation' },
  { id: 'clothing', emoji: '👕', label: 'Clothing' },
  { id: 'savings', emoji: '🎯', label: 'Savings' },
  { id: 'entertainment', emoji: '🎉', label: 'Entertainment' },
];

export default function CreateGoalScreen() {
  const [goalName, setGoalName] = useState<string>('');
  const [selectedIcon, setSelectedIcon] = useState<GoalIcon | null>(null);
  const [targetAmount, setTargetAmount] = useState<string>('');
  const [description, setDescription] = useState<string>('');

  const handleCreateGoal = () => {
    if (!goalName.trim()) {
      Alert.alert('Error', 'Please enter a goal name');
      return;
    }

    if (!selectedIcon) {
      Alert.alert('Error', 'Please select an icon for your goal');
      return;
    }

    if (!targetAmount.trim() || isNaN(Number(targetAmount))) {
      Alert.alert('Error', 'Please enter a valid target amount');
      return;
    }

    Alert.alert(
      'Goal Created',
      `${goalName} has been created successfully with a target of ₱${Number(targetAmount).toLocaleString()}.`,
      [
        {
          text: 'OK',
          onPress: () => router.back(),
        },
      ]
    );
  };

  const formatCurrency = (value: string) => {
    const number = Number(value.replace(/[^0-9]/g, ''));
    return number.toLocaleString();
  };

  const handleAmountChange = (text: string) => {
    const numericValue = text.replace(/[^0-9]/g, '');
    setTargetAmount(numericValue);
  };

  return (
    <>
      <Stack.Screen 
        options={{ 
          title: 'Create Goal',
          headerStyle: { backgroundColor: theme.colors.white },
          headerTintColor: theme.colors.text,
          headerTitleStyle: { fontWeight: theme.fontWeight.bold },
        }} 
      />
      <SafeAreaView style={styles.container}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <Text style={styles.title}>Goal Details</Text>
            <Text style={styles.subtitle}>
              Give your goal a name and choose an icon
            </Text>
          </View>

          <Card style={styles.formCard}>
            <View style={styles.formSection}>
              <Text style={styles.label}>Goal Name</Text>
              <TextInput
                style={styles.textInput}
                value={goalName}
                onChangeText={setGoalName}
                placeholder="e.g., Maria's Allowance, Electricity Bill"
                placeholderTextColor={theme.colors.textLight}
                maxLength={50}
              />
            </View>

            <View style={styles.formSection}>
              <Text style={styles.label}>Target Amount</Text>
              <View style={styles.amountInputContainer}>
                <Text style={styles.currencySymbol}>₱</Text>
                <TextInput
                  style={styles.amountInput}
                  value={formatCurrency(targetAmount)}
                  onChangeText={handleAmountChange}
                  placeholder="0"
                  placeholderTextColor={theme.colors.textLight}
                  keyboardType="numeric"
                />
              </View>
            </View>

            <View style={styles.formSection}>
              <Text style={styles.label}>Description (Optional)</Text>
              <TextInput
                style={[styles.textInput, styles.descriptionInput]}
                value={description}
                onChangeText={setDescription}
                placeholder="Add a description for this goal..."
                placeholderTextColor={theme.colors.textLight}
                multiline
                numberOfLines={3}
                maxLength={200}
              />
            </View>
          </Card>

          <Card style={styles.iconCard}>
            <Text style={styles.iconSectionTitle}>Choose Icon</Text>
            <View style={styles.iconGrid}>
              {goalIcons.map((icon) => (
                <TouchableOpacity
                  key={icon.id}
                  style={[
                    styles.iconOption,
                    selectedIcon?.id === icon.id && styles.selectedIconOption,
                  ]}
                  onPress={() => setSelectedIcon(icon)}
                >
                  <Text style={styles.iconEmoji}>{icon.emoji}</Text>
                  <Text style={styles.iconLabel}>{icon.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </Card>

          {/* Preview Card */}
          {goalName && selectedIcon && targetAmount && (
            <Card style={styles.previewCard}>
              <Text style={styles.previewTitle}>Preview</Text>
              <View style={styles.goalPreview}>
                <View style={styles.previewHeader}>
                  <Text style={styles.previewIcon}>{selectedIcon.emoji}</Text>
                  <View style={styles.previewDot} />
                </View>
                <Text style={styles.previewName}>{goalName}</Text>
                <Text style={styles.previewAmount}>₱0</Text>
                <Text style={styles.previewTarget}>
                  of ₱{formatCurrency(targetAmount)}
                </Text>
                <View style={styles.previewProgressBar}>
                  <View style={styles.previewProgressFill} />
                </View>
                <Text style={styles.previewStatus}>Not Started</Text>
              </View>
            </Card>
          )}

          <View style={styles.buttonContainer}>
            <Button
              title="Create Goal"
              onPress={handleCreateGoal}
              disabled={!goalName || !selectedIcon || !targetAmount}
              style={styles.createButton}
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
  formCard: {
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  formSection: {
    marginBottom: theme.spacing.lg,
  },
  label: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },
  textInput: {
    borderWidth: 1,
    borderColor: theme.colors.gray300,
    borderRadius: theme.borderRadius.md,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    fontSize: theme.fontSize.md,
    color: theme.colors.text,
    backgroundColor: theme.colors.white,
  },
  amountInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.gray300,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.white,
    paddingHorizontal: theme.spacing.md,
  },
  currencySymbol: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.text,
    marginRight: theme.spacing.xs,
  },
  amountInput: {
    flex: 1,
    paddingVertical: theme.spacing.sm,
    fontSize: theme.fontSize.md,
    color: theme.colors.text,
  },
  descriptionInput: {
    height: 80,
    textAlignVertical: 'top',
  },
  iconCard: {
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  iconSectionTitle: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  iconGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.md,
  },
  iconOption: {
    width: '18%',
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.gray100,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedIconOption: {
    borderColor: theme.colors.primary,
    backgroundColor: '#F0F8FF',
  },
  iconEmoji: {
    fontSize: 24,
    marginBottom: theme.spacing.xs,
  },
  iconLabel: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textLight,
    textAlign: 'center',
  },
  previewCard: {
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  previewTitle: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  goalPreview: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
  },
  previewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.sm,
  },
  previewIcon: {
    fontSize: 24,
  },
  previewDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.white,
  },
  previewName: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.white,
    marginBottom: theme.spacing.xs,
  },
  previewAmount: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.white,
  },
  previewTarget: {
    fontSize: theme.fontSize.sm,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: theme.spacing.sm,
  },
  previewProgressBar: {
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 2,
    marginBottom: theme.spacing.sm,
  },
  previewProgressFill: {
    height: '100%',
    width: '0%',
    backgroundColor: theme.colors.white,
    borderRadius: 2,
  },
  previewStatus: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.white,
    fontWeight: theme.fontWeight.medium,
  },
  buttonContainer: {
    padding: theme.spacing.lg,
  },
  createButton: {
    backgroundColor: theme.colors.primary,
  },
});