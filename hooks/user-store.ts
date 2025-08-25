import AsyncStorage from '@react-native-async-storage/async-storage';
import createContextHook from '@nkzw/create-context-hook';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useState, useEffect } from 'react';
import type { User, Goal, Transaction, AIInsight } from '@/types/user';

const STORAGE_KEYS = {
  USER: 'kaagapay_user',
  GOALS: 'kaagapay_goals',
  TRANSACTIONS: 'kaagapay_transactions',
} as const;

const mockGoals: Goal[] = [
  {
    id: '1',
    name: "Maria's Allowance",
    targetAmount: 8000,
    currentAmount: 4500,
    category: 'allowance',
    icon: '💰',
    color: '#F39C12',
    status: 'on-track',
    permissions: {
      canSpend: true,
      requiresApproval: false,
      maxSpendLimit: 1000,
    },
  },
  {
    id: '2',
    name: 'Electricity Bill',
    targetAmount: 3000,
    currentAmount: 3000,
    category: 'bills',
    icon: '⚡',
    color: '#F39C12',
    status: 'on-track',
    dueDate: '2025-01-26',
    permissions: {
      canSpend: true,
      requiresApproval: false,
    },
  },
  {
    id: '3',
    name: 'Emergency Fund',
    targetAmount: 15000,
    currentAmount: 13000,
    category: 'emergency',
    icon: '🏥',
    color: '#E74C3C',
    status: 'on-track',
    permissions: {
      canSpend: false,
      requiresApproval: true,
    },
  },
  {
    id: '4',
    name: 'Kids Education',
    targetAmount: 12000,
    currentAmount: 4000,
    category: 'education',
    icon: '📚',
    color: '#2ECC71',
    status: 'on-track',
    permissions: {
      canSpend: true,
      requiresApproval: true,
      maxSpendLimit: 2000,
    },
  },
];

const mockInsights: AIInsight[] = [
  {
    id: '1',
    type: 'alert',
    title: 'Electricity Budget Alert',
    message: 'Your electricity spending is 30% higher this month. The bill is due in 3 days.',
    priority: 'high',
    icon: '⚠️',
    color: '#E74C3C',
  },
  {
    id: '2',
    type: 'opportunity',
    title: 'Savings Opportunity',
    message: 'You have ₱2,000 unused in your Emergency Fund. Consider moving it to a high-yield savings account.',
    priority: 'medium',
    icon: '💡',
    color: '#F39C12',
  },
];

export const [UserProvider, useUser] = createContextHook(() => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const queryClient = useQueryClient();

  const userQuery = useQuery({
    queryKey: ['user'],
    queryFn: async () => {
      const stored = await AsyncStorage.getItem(STORAGE_KEYS.USER);
      return stored ? JSON.parse(stored) : null;
    },
  });

  const goalsQuery = useQuery({
    queryKey: ['goals'],
    queryFn: async () => {
      const stored = await AsyncStorage.getItem(STORAGE_KEYS.GOALS);
      return stored ? JSON.parse(stored) : mockGoals;
    },
  });

  const transactionsQuery = useQuery({
    queryKey: ['transactions'],
    queryFn: async () => {
      const stored = await AsyncStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
      return stored ? JSON.parse(stored) : [];
    },
  });

  const saveUserMutation = useMutation({
    mutationFn: async (user: User) => {
      await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
      return user;
    },
    onSuccess: (user) => {
      setCurrentUser(user);
      queryClient.invalidateQueries({ queryKey: ['user'] });
    },
  });

  const saveGoalsMutation = useMutation({
    mutationFn: async (goals: Goal[]) => {
      await AsyncStorage.setItem(STORAGE_KEYS.GOALS, JSON.stringify(goals));
      return goals;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['goals'] });
    },
  });

  useEffect(() => {
    if (userQuery.data) {
      setCurrentUser(userQuery.data);
    }
  }, [userQuery.data]);

  const login = (user: User) => {
    saveUserMutation.mutate(user);
  };

  const logout = async () => {
    await AsyncStorage.removeItem(STORAGE_KEYS.USER);
    setCurrentUser(null);
    queryClient.invalidateQueries({ queryKey: ['user'] });
  };

  const updateGoal = (goalId: string, updates: Partial<Goal>) => {
    const currentGoals = goalsQuery.data || [];
    const updatedGoals = currentGoals.map((goal: Goal) =>
      goal.id === goalId ? { ...goal, ...updates } : goal
    );
    saveGoalsMutation.mutate(updatedGoals);
  };

  const addGoal = (goal: Omit<Goal, 'id'>) => {
    const currentGoals = goalsQuery.data || [];
    const newGoal: Goal = {
      ...goal,
      id: Date.now().toString(),
    };
    saveGoalsMutation.mutate([...currentGoals, newGoal]);
  };

  const getTotalAllocated = () => {
    const goals = goalsQuery.data || [];
    return goals.reduce((total: number, goal: Goal) => total + goal.currentAmount, 0);
  };

  const getTotalSpent = () => {
    const transactions = transactionsQuery.data || [];
    return transactions
      .filter((t: Transaction) => t.type === 'withdrawal')
      .reduce((total: number, t: Transaction) => total + t.amount, 0);
  };

  const getActiveGoalsCount = () => {
    const goals = goalsQuery.data || [];
    return goals.filter((goal: Goal) => goal.status !== 'completed').length;
  };

  return {
    user: currentUser,
    goals: goalsQuery.data || [],
    transactions: transactionsQuery.data || [],
    insights: mockInsights,
    isLoading: userQuery.isLoading || goalsQuery.isLoading,
    login,
    logout,
    updateGoal,
    addGoal,
    getTotalAllocated,
    getTotalSpent,
    getActiveGoalsCount,
  };
});