// SDK 56부터 expo-router는 react-navigation 값을 직접 re-export한다.
// (@react-navigation/native 에서 직접 import하면 번들이 깨짐. Theme 타입은 re-export 안 되므로
//  typeof DefaultTheme 로 대신함.)
import { DefaultTheme } from 'expo-router';

/**
 * 산다 팔레트의 JS 색값. className 으로 못 주는 곳에서 사용:
 * SVG·인라인 스타일·NAV_THEME 등.
 * tailwind.config / global.css 와 값을 함께 갱신할 것.
 */
export const THEME = {
  bg: '#F9FAFB',
  surface: '#FFFFFF',
  sunken: '#F3F4F6',
  ink: '#111827',
  ink2: '#4B5563',
  ink3: '#6B7280',
  ink4: '#9CA3AF',
  line: '#EDF0F3',
  border: '#E5E7EB',
  brand: '#0DAAE8', // 스카이블루: CTA/그래픽
  brandPress: '#0B82B8',
  brandSoft: '#EBF7FF',
  up: '#0B82B8', // 증가 텍스트(AA)
  down: '#FB1C7D', // 감소(핑크) — 그래픽/배경/테두리용(비비드)
  downText: '#D11E6E', // 감소 텍스트용(흰 배경 AA 5.09:1)
  downSoft: '#FFECF4',
  milestone: '#946A00', // 하이라이트(앰버)
  milestoneSoft: '#FFF3D0',
  chev: '#8A94A3', // 행 chevron
};

/** expo-router <ThemeProvider> 네비게이션 테마 (라이트 고정). */
export const NAV_THEME: typeof DefaultTheme = {
  ...DefaultTheme,
  colors: {
    background: THEME.bg,
    border: THEME.border,
    card: THEME.surface,
    notification: THEME.down,
    primary: THEME.brand,
    text: THEME.ink,
  },
};
