import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '@/constants/theme';



export default function SplashScreen() {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/onboarding');
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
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
              Connecting OFW families{"\n"}through transparent financial{"\n"}management
            </Text>
          </View>
        </View>
        
        <View style={styles.bottomIndicator}>
          <View style={styles.progressBar} />
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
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
  title: {
    fontSize: 48,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.white,
    marginBottom: theme.spacing.sm,
    textAlign: 'center',
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: theme.fontSize.lg,
    color: theme.colors.white,
    marginBottom: theme.spacing.xxl,
    textAlign: 'center',
    opacity: 0.9,
    fontWeight: theme.fontWeight.medium,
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
  bottomIndicator: {
    alignItems: 'center',
    paddingBottom: theme.spacing.xl,
  },
  progressBar: {
    width: 134,
    height: 5,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    borderRadius: 2.5,
  },
});