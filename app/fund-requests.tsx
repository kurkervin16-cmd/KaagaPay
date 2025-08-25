import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack } from 'expo-router';
import { AlertTriangle, Clock, CheckCircle, X } from 'lucide-react-native';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { theme } from '@/constants/theme';

interface FundRequest {
  id: string;
  category: string;
  amount: number;
  description: string;
  date: string;
  time: string;
  urgency: 'low' | 'medium' | 'high' | 'urgent';
  status: 'pending' | 'approved' | 'denied';
  icon: string;
  aiInsight?: string;
}

const mockRequests: FundRequest[] = [
  {
    id: '1',
    category: 'Medical',
    amount: 5000,
    description: 'Mom needs to see the doctor urgently. Her blood pressure medication ran out.',
    date: '1/16/2024',
    time: '8:00:00 AM',
    urgency: 'urgent',
    status: 'pending',
    icon: '🏥',
    aiInsight: 'AI detected urgency in this message. Consider prioritizing this request.',
  },
  {
    id: '2',
    category: 'Education',
    amount: 2500,
    description: 'School tuition payment due next week.',
    date: '1/15/2024',
    time: '2:30:00 PM',
    urgency: 'high',
    status: 'pending',
    icon: '📚',
  },
  {
    id: '3',
    category: 'Utilities',
    amount: 1200,
    description: 'Electricity bill payment',
    date: '1/14/2024',
    time: '10:15:00 AM',
    urgency: 'medium',
    status: 'approved',
    icon: '⚡',
  },
];

export default function FundRequestsScreen() {
  const [requests, setRequests] = useState<FundRequest[]>(mockRequests);

  const formatCurrency = (amount: number) => {
    return `₱${amount.toLocaleString()}`;
  };

  const getUrgencyColor = (urgency: FundRequest['urgency']) => {
    switch (urgency) {
      case 'urgent':
        return theme.colors.danger;
      case 'high':
        return theme.colors.warning;
      case 'medium':
        return theme.colors.primary;
      case 'low':
        return theme.colors.secondary;
      default:
        return theme.colors.gray500;
    }
  };

  const getUrgencyLabel = (urgency: FundRequest['urgency']) => {
    switch (urgency) {
      case 'urgent':
        return 'URGENT';
      case 'high':
        return 'HIGH';
      case 'medium':
        return 'MEDIUM';
      case 'low':
        return 'LOW';
      default:
        return 'UNKNOWN';
    }
  };

  const handleApprove = (requestId: string) => {
    setRequests(prev => 
      prev.map(req => 
        req.id === requestId 
          ? { ...req, status: 'approved' as const }
          : req
      )
    );
    
    Alert.alert(
      'Request Approved',
      'The fund request has been approved and funds will be transferred shortly.',
      [{ text: 'OK' }]
    );
  };

  const handleDeny = (requestId: string) => {
    Alert.alert(
      'Deny Request',
      'Are you sure you want to deny this fund request?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Deny',
          style: 'destructive',
          onPress: () => {
            setRequests(prev => 
              prev.map(req => 
                req.id === requestId 
                  ? { ...req, status: 'denied' as const }
                  : req
              )
            );
          },
        },
      ]
    );
  };

  const pendingRequests = requests.filter(req => req.status === 'pending');
  const processedRequests = requests.filter(req => req.status !== 'pending');

  return (
    <>
      <Stack.Screen 
        options={{ 
          title: 'Fund Requests',
          headerStyle: { backgroundColor: theme.colors.white },
          headerTintColor: theme.colors.text,
          headerTitleStyle: { fontWeight: theme.fontWeight.bold },
        }} 
      />
      <SafeAreaView style={styles.container}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <Text style={styles.title}>Fund Requests</Text>
            <Text style={styles.subtitle}>
              Review and respond to fund requests from your family
            </Text>
          </View>

          {pendingRequests.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Pending Requests</Text>
              
              {pendingRequests.map((request) => (
                <Card key={request.id} style={styles.requestCard}>
                  <View style={styles.requestHeader}>
                    <View style={styles.categoryInfo}>
                      <Text style={styles.categoryIcon}>{request.icon}</Text>
                      <View>
                        <Text style={styles.categoryName}>{request.category}</Text>
                        <View style={[styles.urgencyBadge, { backgroundColor: getUrgencyColor(request.urgency) }]}>
                          <Text style={styles.urgencyText}>{getUrgencyLabel(request.urgency)}</Text>
                        </View>
                      </View>
                    </View>
                    <Text style={styles.requestAmount}>{formatCurrency(request.amount)}</Text>
                  </View>
                  
                  <Text style={styles.requestDescription}>{request.description}</Text>
                  
                  <View style={styles.requestMeta}>
                    <Clock size={14} color={theme.colors.textLight} />
                    <Text style={styles.requestTime}>{request.date}</Text>
                    <Text style={styles.requestTime}>{request.time}</Text>
                  </View>
                  
                  {request.aiInsight && (
                    <View style={styles.aiInsightContainer}>
                      <AlertTriangle size={16} color={theme.colors.warning} />
                      <Text style={styles.aiInsightText}>{request.aiInsight}</Text>
                    </View>
                  )}
                  
                  <View style={styles.actionButtons}>
                    <Button
                      title="Deny"
                      onPress={() => handleDeny(request.id)}
                      variant="outline"
                      style={[styles.actionButton, styles.denyButton]}
                      textStyle={styles.denyButtonText}
                    />
                    <Button
                      title="Approve"
                      onPress={() => handleApprove(request.id)}
                      style={[styles.actionButton, styles.approveButton]}
                    />
                  </View>
                </Card>
              ))}
            </View>
          )}

          {processedRequests.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Recent Activity</Text>
              
              {processedRequests.map((request) => (
                <Card key={request.id} style={[styles.requestCard, styles.processedCard]}>
                  <View style={styles.requestHeader}>
                    <View style={styles.categoryInfo}>
                      <Text style={styles.categoryIcon}>{request.icon}</Text>
                      <View>
                        <Text style={styles.categoryName}>{request.category}</Text>
                        <View style={styles.statusContainer}>
                          {request.status === 'approved' ? (
                            <CheckCircle size={16} color={theme.colors.secondary} />
                          ) : (
                            <X size={16} color={theme.colors.danger} />
                          )}
                          <Text style={[
                            styles.statusText,
                            { color: request.status === 'approved' ? theme.colors.secondary : theme.colors.danger }
                          ]}>
                            {request.status === 'approved' ? 'Approved' : 'Denied'}
                          </Text>
                        </View>
                      </View>
                    </View>
                    <Text style={styles.requestAmount}>{formatCurrency(request.amount)}</Text>
                  </View>
                  
                  <Text style={styles.requestDescription}>{request.description}</Text>
                  
                  <View style={styles.requestMeta}>
                    <Clock size={14} color={theme.colors.textLight} />
                    <Text style={styles.requestTime}>{request.date}</Text>
                    <Text style={styles.requestTime}>{request.time}</Text>
                  </View>
                </Card>
              ))}
            </View>
          )}

          {pendingRequests.length === 0 && processedRequests.length === 0 && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateIcon}>📝</Text>
              <Text style={styles.emptyStateTitle}>No Fund Requests</Text>
              <Text style={styles.emptyStateDescription}>
                When family members request funds, they&apos;ll appear here for your review.
              </Text>
            </View>
          )}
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
  section: {
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  requestCard: {
    marginBottom: theme.spacing.md,
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.primary,
  },
  processedCard: {
    opacity: 0.8,
    borderLeftColor: theme.colors.gray300,
  },
  requestHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.md,
  },
  categoryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  categoryIcon: {
    fontSize: 24,
    marginRight: theme.spacing.md,
  },
  categoryName: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  urgencyBadge: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 2,
    borderRadius: theme.borderRadius.sm,
    alignSelf: 'flex-start',
  },
  urgencyText: {
    fontSize: theme.fontSize.xs,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.white,
  },
  requestAmount: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.primary,
  },
  requestDescription: {
    fontSize: theme.fontSize.md,
    color: theme.colors.text,
    lineHeight: 20,
    marginBottom: theme.spacing.md,
  },
  requestMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
    marginBottom: theme.spacing.md,
  },
  requestTime: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textLight,
  },
  aiInsightContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFF8E1',
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.sm,
    marginBottom: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  aiInsightText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.warning,
    fontWeight: theme.fontWeight.medium,
    flex: 1,
    lineHeight: 18,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: theme.spacing.md,
  },
  actionButton: {
    flex: 1,
  },
  denyButton: {
    borderColor: theme.colors.danger,
  },
  denyButtonText: {
    color: theme.colors.danger,
  },
  approveButton: {
    backgroundColor: theme.colors.secondary,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  statusText: {
    fontSize: theme.fontSize.sm,
    fontWeight: theme.fontWeight.medium,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.xl,
    marginTop: theme.spacing.xl,
  },
  emptyStateIcon: {
    fontSize: 48,
    marginBottom: theme.spacing.md,
  },
  emptyStateTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },
  emptyStateDescription: {
    fontSize: theme.fontSize.md,
    color: theme.colors.textLight,
    textAlign: 'center',
    lineHeight: 22,
  },
});