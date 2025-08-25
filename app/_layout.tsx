import { Stack } from 'expo-router';
import React, { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Text, View } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';

// This is the most minimal layout file possible to debug the crash.
// It will try to render a simple text view.

SplashScreen.preventAutoHideAsync();

function RootLayoutNav() {
  useEffect(() => {
    // Hide the splash screen immediately
    SplashScreen.hideAsync();
  }, []);

  return (
    <Stack>
      {/* We are only rendering the tabs to bypass any issues in splash/onboarding/ai-assistant */}
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <RootLayoutNav />
    </GestureHandlerRootView>
  );
}
