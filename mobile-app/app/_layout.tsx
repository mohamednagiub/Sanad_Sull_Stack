import { DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack, useRouter, useRootNavigationState, useSegments } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import 'react-native-reanimated';
import '../src/i18n';
import { Provider } from 'react-redux';
import { store } from '../src/store';
import { useAppDispatch, useAppSelector } from '../src/hooks/useAppStore';
import { restoreSession } from '../src/store/slices/authSlice';
import { SafeAreaProvider } from 'react-native-safe-area-context';

SplashScreen.preventAutoHideAsync();

function AppNavigator() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const segments = useSegments();
  const rootNavigationState = useRootNavigationState();
  const { user, loading } = useAppSelector((state) => state.auth);

  useEffect(() => {
    dispatch(restoreSession()).finally(() => {
      SplashScreen.hideAsync();
    });
  }, [dispatch]);

  useEffect(() => {
    if (!rootNavigationState?.key || loading) return;

    const timeout = setTimeout(() => {
      const inTabs = segments[0] === '(tabs)';
      const onCompleteProfile = segments[0] === 'complete-profile';

      if (!user && (inTabs || onCompleteProfile)) {
        router.replace('/login');
      } else if (user) {
        const isProfileIncomplete = !user.phone || !user.governorate;
        const isTopLevelProtected = ['shop', 'academy', 'ai-chat', 'doctors', 'patient', 'settings', 'schedule', 'games'].includes(segments[0]);
        
        if (isProfileIncomplete && !onCompleteProfile) {
          router.replace('/complete-profile');
        } else if (!isProfileIncomplete && (onCompleteProfile || (!inTabs && !isTopLevelProtected))) {
          router.replace('/(tabs)');
        }
      }
    }, 0);

    return () => clearTimeout(timeout);
  }, [user, loading, rootNavigationState?.key, segments, router]);

  return (
    <ThemeProvider value={DefaultTheme}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen
          name="settings"
          options={{
            headerShown: true,
            headerTitle: 'Settings',
            headerBackTitle: 'Back',
            headerStyle: { backgroundColor: '#f8fafc' },
            headerTitleStyle: { fontWeight: '900', fontSize: 18, color: '#0f172a' },
            headerTintColor: '#0ea5e9',
          }}
        />
        <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
        <Stack.Screen name="complete-profile" options={{ headerShown: false }} />
        <Stack.Screen name="academy" options={{ headerShown: false }} />
        <Stack.Screen name="shop" options={{ headerShown: false }} />
        <Stack.Screen name="ai-chat" options={{ headerShown: false }} />
        <Stack.Screen name="doctors" options={{ headerShown: false }} />
        <Stack.Screen name="games" options={{ headerShown: false }} />
        <Stack.Screen name="+not-found" />
      </Stack>
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <AppNavigator />
      </SafeAreaProvider>
    </Provider>
  );
}
