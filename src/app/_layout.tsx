import '../../global.css';

import { useFonts } from 'expo-font';
import { Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import '@/i18n';
import { NAV_THEME } from '@/lib/theme';

// 폰트가 준비될 때까지 스플래시를 유지한다.
void SplashScreen.preventAutoHideAsync();

// 딥링크로 서브 화면에 진입해도 (tabs)를 밑에 깔아 router.back()이 항상 탭으로 가게 한다.
export const unstable_settings = { anchor: '(tabs)' };

// 라이트 전용 팔레트(app.json userInterfaceStyle="light")라 테마·상태바를 라이트로 고정.
export default function RootLayout() {
  // Pretendard: 가중치별 family를 명시해 로드(크로스플랫폼 안전).
  const [fontsLoaded, fontError] = useFonts({
    'Pretendard-Regular': require('../../assets/fonts/Pretendard-Regular.otf'),
    'Pretendard-Medium': require('../../assets/fonts/Pretendard-Medium.otf'),
    'Pretendard-SemiBold': require('../../assets/fonts/Pretendard-SemiBold.otf'),
    'Pretendard-Bold': require('../../assets/fonts/Pretendard-Bold.otf'),
    'Pretendard-ExtraBold': require('../../assets/fonts/Pretendard-ExtraBold.otf'),
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      void SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  // 폰트 준비 전엔 렌더 보류(스플래시 유지). 로딩 실패 시엔 시스템 폰트로 진행.
  if (!fontsLoaded && !fontError) {
    return null;
  }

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
