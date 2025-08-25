import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack, router } from 'expo-router';
import { 
  User, 
  Settings, 
  Shield, 
  Bell, 
  HelpCircle, 
  LogOut,
  ChevronRight,
  Phone,
  Mail,
  MapPin
} from 'lucide-react-native';
import { Card } from '@/components/Card';
import { theme } from '@/constants/theme';
import { useUser } from '@/hooks/user-store';

export default function ProfileScreen() {
  const { user, logout } = useUser();

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive',
          onPress: () => {
            logout();
            router.replace('/onboarding');
          }
        },
      ]
    );
  };

  const menuItems = [
    {
      icon: <Settings size={20} color={theme.colors.textLight} />,
      title: 'Account Settings',
      subtitle: 'Manage your account preferences',
      onPress: () => {},
    },
    {
      icon: <Shield size={20} color={theme.colors.textLight} />,
      title: 'Security & Privacy',
      subtitle: 'Password, biometrics, and privacy settings',
      onPress: () => {},
    },
    {
      icon: <Bell size={20} color={theme.colors.textLight} />,
      title: 'Notifications',
      subtitle: 'Manage your notification preferences',
      onPress: () => {},
    },
    {
      icon: <HelpCircle size={20} color={theme.colors.textLight} />,
      title: 'Help & Support',
      subtitle: 'Get help and contact support',
      onPress: () => {},
    },
  ];

  if (!user) {
    return null;
  }

  return (
    <>
      <Stack.Screen 
        options={{ 
          title: 'Profile',
          headerStyle: { backgroundColor: theme.colors.primary },
          headerTintColor: theme.colors.white,
          headerTitleStyle: { fontWeight: theme.fontWeight.bold },
        }} 
      />
      <SafeAreaView style={styles.container}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Profile Header */}
          <Card style={styles.profileCard}>
            <View style={styles.profileHeader}>
              <View style={styles.avatar}>
                <User size={32} color={theme.colors.white} />
              </View>
              <View style={styles.profileInfo}>
                <Text style={styles.profileName}>{user.name}</Text>
                <Text style={styles.profileRole}>
                  {user.role === 'ofw' ? 'OFW Sender' : 'Family Member'}
                </Text>
                <View style={styles.verificationBadge}>
                  <Shield size={12} color={theme.colors.secondary} />
                  <Text style={styles.verificationText}>Verified Account</Text>
                </View>
              </View>
            </View>
            
            <View style={styles.contactInfo}>
              <View style={styles.contactItem}>
                <Phone size={16} color={theme.colors.textLight} />
                <Text style={styles.contactText}>{user.phone}</Text>
              </View>
              <View style={styles.contactItem}>
                <Mail size={16} color={theme.colors.textLight} />
                <Text style={styles.contactText}>maria.santos@email.com</Text>
              </View>
              <View style={styles.contactItem}>
                <MapPin size={16} color={theme.colors.textLight} />
                <Text style={styles.contactText}>
                  {user.role === 'ofw' ? 'Dubai, UAE' : 'Manila, Philippines'}
                </Text>
              </View>
            </View>
          </Card>

          {/* Quick Stats */}
          <Card style={styles.statsCard}>
            <Text style={styles.statsTitle}>Account Summary</Text>
            <View style={styles.stats}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>₱38,000</Text>
                <Text style={styles.statLabel}>Total Managed</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>4</Text>
                <Text style={styles.statLabel}>Active Goals</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>12</Text>
                <Text style={styles.statLabel}>Transactions</Text>
              </View>
            </View>
          </Card>

          {/* Menu Items */}
          <View style={styles.menuSection}>
            {menuItems.map((item, index) => (
              <TouchableOpacity key={index} style={styles.menuItem} onPress={item.onPress}>
                <View style={styles.menuIcon}>
                  {item.icon}
                </View>
                <View style={styles.menuContent}>
                  <Text style={styles.menuTitle}>{item.title}</Text>
                  <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
                </View>
                <ChevronRight size={20} color={theme.colors.textLight} />
              </TouchableOpacity>
            ))}
          </View>

          {/* App Info */}
          <Card style={styles.appInfoCard}>
            <Text style={styles.appInfoTitle}>KaagaPay</Text>
            <Text style={styles.appInfoVersion}>Version 1.0.0</Text>
            <Text style={styles.appInfoDescription}>
              Secure financial management for OFW families
            </Text>
          </Card>

          {/* Logout Button */}
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <LogOut size={20} color={theme.colors.danger} />
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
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
  profileCard: {
    margin: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.md,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  profileRole: {
    fontSize: theme.fontSize.md,
    color: theme.colors.textLight,
    marginBottom: theme.spacing.xs,
  },
  verificationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  verificationText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.secondary,
    fontWeight: theme.fontWeight.medium,
  },
  contactInfo: {
    gap: theme.spacing.sm,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  contactText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textLight,
  },
  statsCard: {
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  statsTitle: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  statLabel: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textLight,
  },
  menuSection: {
    paddingHorizontal: theme.spacing.lg,
    gap: theme.spacing.xs,
  },
  menuItem: {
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
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.gray100,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.md,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.medium,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  menuSubtitle: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textLight,
  },
  appInfoCard: {
    margin: theme.spacing.lg,
    alignItems: 'center',
  },
  appInfoTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  appInfoVersion: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textLight,
    marginBottom: theme.spacing.sm,
  },
  appInfoDescription: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textLight,
    textAlign: 'center',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.white,
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    gap: theme.spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  logoutText: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.medium,
    color: theme.colors.danger,
  },
});