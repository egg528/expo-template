import '../../global.css';

import { Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import '@/i18n';
import { NAV_THEME } from '@/lib/theme';

// 딥링크로 서브 화면에 진입해도 (tabs)를 밑에 깔아 router.back()이 항상 탭으로 가게 한다.
export const unstable_settings = { anchor: '(tabs)' };

// 라이트 전용 팔레트(app.json userInterfaceStyle="light")라 테마·상태바를 라이트로 고정.
export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ThemeProvider value={NAV_THEME}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="+not-found" />
        </Stack>
        <StatusBar style="dark" />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
