import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Smartphone, CreditCard } from 'lucide-react-native';
import { theme } from '@/constants/theme';
import { useUser } from '@/hooks/user-store';
import type { UserRole } from '@/types/user';



export default function OnboardingScreen() {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const { login } = useUser();

  const handleRoleSelect = (role: UserRole) => {
    const mockUser = {
      id: '1',
      name: role === 'ofw' ? 'Maria Santos' : 'Juan Santos',
      role,
      phone: '+639123456789',
      isVerified: true,
    };
    
    login(mockUser);
    router.replace('/(tabs)');
  };

  const renderSplashScreen = () => (
    <LinearGradient
      colors={['#5BA7F7', '#4A90E2']}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          {/* KaagaPay Logo */}
          <View style={styles.logoContainer}>
            <View style={styles.logoCircle}>
              <View style={styles.logoInner}>
                <View style={styles.familyIcon}>
                  <View style={[styles.person, styles.person1]} />
                  <View style={[styles.person, styles.person2]} />
                  <View style={[styles.person, styles.person3]} />
                </View>
                <View style={styles.protectiveHand} />
              </View>
            </View>
          </View>
          
          <Text style={styles.title}>KaagaPay</Text>
          <Text style={styles.subtitle}>Secure. Simple. Family-First.</Text>
          
          <View style={styles.descriptionContainer}>
            <Text style={styles.description}>
              Connecting OFW families through transparent financial management
            </Text>
          </View>
        </View>
        
        <TouchableOpacity
          style={styles.continueButton}
          onPress={() => setCurrentStep(1)}
        >
          <View style={styles.progressIndicator} />
        </TouchableOpacity>
      </SafeAreaView>
    </LinearGradient>
  );

  const renderRoleSelection = () => (
    <LinearGradient
      colors={['#5BA7F7', '#4A90E2']}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          {/* KaagaPay Logo */}
          <View style={styles.headerLogoContainer}>
            <View style={styles.headerLogoCircle}>
              <View style={styles.headerLogoInner}>
                <View style={styles.headerFamilyIcon}>
                  <View style={[styles.headerPerson, styles.headerPerson1]} />
                  <View style={[styles.headerPerson, styles.headerPerson2]} />
                  <View style={[styles.headerPerson, styles.headerPerson3]} />
                </View>
                <View style={styles.headerProtectiveHand} />
              </View>
            </View>
          </View>
          <Text style={styles.headerTitle}>KaagaPay</Text>
        </View>

        <View style={styles.roleContent}>
          <Text style={styles.roleTitle}>Who are you?</Text>
          <Text style={styles.roleSubtitle}>Choose your role to get started</Text>

          <View style={styles.roleOptions}>
            <TouchableOpacity
              style={styles.roleCard}
              onPress={() => handleRoleSelect('ofw')}
            >
              <View style={styles.roleIconContainer}>
                <Smartphone size={28} color={theme.colors.primary} />
              </View>
              <Text style={styles.roleCardTitle}>OFW Sender</Text>
              <Text style={styles.roleCardDescription}>
                I work abroad and send money to my family
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.roleCard}
              onPress={() => handleRoleSelect('family')}
            >
              <View style={styles.roleIconContainer}>
                <CreditCard size={28} color={theme.colors.secondary} />
              </View>
              <Text style={styles.roleCardTitle}>Family Member</Text>
              <Text style={styles.roleCardDescription}>
                I receive and manage funds from my OFW family member
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.pagination}>
            <View style={[styles.dot, styles.inactiveDot]} />
            <View style={[styles.dot, styles.activeDot]} />
            <View style={[styles.dot, styles.inactiveDot]} />
            <View style={[styles.dot, styles.inactiveDot]} />
          </View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );

  return currentStep === 0 ? renderSplashScreen() : renderRoleSelection();
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.lg,
  },
  iconContainer: {
    marginBottom: theme.spacing.xl,
  },
  icon: {
    fontSize: 80,
  },
  title: {
    fontSize: theme.fontSize.xxxl + 16,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.white,
    marginBottom: theme.spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: theme.fontSize.lg,
    color: theme.colors.white,
    marginBottom: theme.spacing.xxl,
    textAlign: 'center',
    opacity: 0.9,
  },
  descriptionContainer: {
    paddingHorizontal: theme.spacing.lg,
  },
  description: {
    fontSize: theme.fontSize.md,
    color: theme.colors.white,
    textAlign: 'center',
    lineHeight: 24,
    opacity: 0.8,
  },
  continueButton: {
    alignItems: 'center',
    paddingBottom: theme.spacing.xl,
  },
  progressIndicator: {
    width: 134,
    height: 5,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 2.5,
  },
  header: {
    alignItems: 'center',
    paddingTop: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
  },
  headerIcon: {
    fontSize: 40,
    marginBottom: theme.spacing.sm,
  },
  headerTitle: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.white,
  },
  roleContent: {
    flex: 1,
    paddingHorizontal: theme.spacing.lg,
  },
  roleTitle: {
    fontSize: theme.fontSize.xxxl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.white,
    textAlign: 'center',
    marginBottom: theme.spacing.sm,
  },
  roleSubtitle: {
    fontSize: theme.fontSize.md,
    color: theme.colors.white,
    textAlign: 'center',
    marginBottom: theme.spacing.xxl,
    opacity: 0.9,
  },
  roleOptions: {
    gap: theme.spacing.lg,
    marginBottom: theme.spacing.xxl,
  },
  roleCard: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    alignItems: 'center',
    minHeight: 140,
    justifyContent: 'center',
  },
  roleCardTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.text,
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing.sm,
  },
  roleCardDescription: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textLight,
    textAlign: 'center',
    lineHeight: 20,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: theme.spacing.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  activeDot: {
    backgroundColor: theme.colors.white,
  },
  inactiveDot: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  // Logo styles for splash screen
  logoContainer: {
    marginBottom: theme.spacing.xl,
  },
  logoCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  logoInner: {
    width: 80,
    height: 80,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  familyIcon: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 8,
  },
  person: {
    backgroundColor: theme.colors.white,
    borderRadius: 50,
    marginHorizontal: 1,
  },
  person1: {
    width: 16,
    height: 20,
  },
  person2: {
    width: 12,
    height: 16,
  },
  person3: {
    width: 8,
    height: 12,
  },
  protectiveHand: {
    position: 'absolute',
    bottom: -5,
    left: -10,
    right: -10,
    height: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 10,
    transform: [{ scaleX: 1.2 }],
  },
  // Header logo styles
  headerLogoContainer: {
    marginBottom: theme.spacing.sm,
  },
  headerLogoCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  headerLogoInner: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  headerFamilyIcon: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 4,
  },
  headerPerson: {
    backgroundColor: theme.colors.white,
    borderRadius: 50,
    marginHorizontal: 0.5,
  },
  headerPerson1: {
    width: 8,
    height: 10,
  },
  headerPerson2: {
    width: 6,
    height: 8,
  },
  headerPerson3: {
    width: 4,
    height: 6,
  },
  headerProtectiveHand: {
    position: 'absolute',
    bottom: -2,
    left: -5,
    right: -5,
    height: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 5,
    transform: [{ scaleX: 1.2 }],
  },
  roleIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.gray100,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.sm,
  },
});