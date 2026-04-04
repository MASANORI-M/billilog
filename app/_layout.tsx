import { useEffect, useState } from 'react';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { getDatabase } from '@/lib/db';

// スプラッシュを自動非表示にしない
SplashScreen.preventAutoHideAsync();

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [dbReady, setDbReady] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        await getDatabase();
      } catch (e) {
        console.error('DB initialization failed:', e);
      } finally {
        setDbReady(true);
        await SplashScreen.hideAsync();
      }
    })();
  }, []);

  if (!dbReady) return null;

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="position-modal"
          options={{ presentation: 'modal', title: '配置登録' }}
        />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
