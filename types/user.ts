export type UserRole = 'ofw' | 'family';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  phone: string;
  isVerified: boolean;
}

export interface Goal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  category: 'allowance' | 'bills' | 'emergency' | 'education' | 'savings';
  icon: string;
  color: string;
  status: 'on-track' | 'behind' | 'completed';
  dueDate?: string;
  permissions: {
    canSpend: boolean;
    requiresApproval: boolean;
    maxSpendLimit?: number;
  };
}

export interface Transaction {
  id: string;
  goalId: string;
  amount: number;
  type: 'deposit' | 'withdrawal' | 'transfer';
  description: string;
  date: string;
  status: 'pending' | 'completed' | 'failed';
  receipt?: string;
}

export interface AIInsight {
  id: string;
  type: 'alert' | 'opportunity' | 'tip';
  title: string;
  message: string;
  priority: 'high' | 'medium' | 'low';
  icon: string;
  color: string;
}