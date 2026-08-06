import {
  Text as RNText,
  type TextProps as RNTextProps,
  type TextStyle,
} from 'react-native';

import { cn } from '@/lib/utils';

/**
 * 타입 스케일 (산다 시안). 숫자 표시용 display/amount는 tabular 기본.
 * Pretendard는 가중치별 family를 명시(크로스플랫폼 안전). letterSpacing은 RN 기준 px(em×size).
 */
export type TextVariant =
  | 'display' // 큰 숫자/헤드라인
  | 'title' // 화면 제목
  | 'headline' // 섹션/카드 제목
  | 'body' // 본문
  | 'label' // 리스트 행 이름 등 (ink-2)
  | 'amount' // 리스트 행 숫자 (tabular)
  | 'caption' // 날짜·보조 (ink-2)
  | 'overline' // 트래킹 준 작은 라벨 (ink-2)
  | 'button'; // 버튼 라벨 (Bold 16)

const STYLE: Record<TextVariant, TextStyle> = {
  display: {
    fontFamily: 'Pretendard-ExtraBold',
    fontSize: 38,
    lineHeight: 40,
    letterSpacing: -0.95,
  },
  title: {
    fontFamily: 'Pretendard-Bold',
    fontSize: 22,
    lineHeight: 28,
    letterSpacing: -0.44,
  },
  headline: { fontFamily: 'Pretendard-Bold', fontSize: 17, lineHeight: 22 },
  body: { fontFamily: 'Pretendard-Medium', fontSize: 15, lineHeight: 21 },
  label: { fontFamily: 'Pretendard-SemiBold', fontSize: 15.5, lineHeight: 20 },
  amount: {
    fontFamily: 'Pretendard-Bold',
    fontSize: 15.5,
    lineHeight: 20,
    letterSpacing: -0.16,
  },
  caption: { fontFamily: 'Pretendard-Medium', fontSize: 13, lineHeight: 18 },
  overline: {
    fontFamily: 'Pretendard-SemiBold',
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 1.44,
  },
  button: {
    fontFamily: 'Pretendard-Bold',
    fontSize: 16,
    lineHeight: 20,
    letterSpacing: -0.16,
  },
};

/** variant 기본 색 (className 으로 덮어쓸 수 있음). */
const DEFAULT_COLOR: Record<TextVariant, string> = {
  display: 'text-ink',
  title: 'text-ink',
  headline: 'text-ink',
  body: 'text-ink',
  label: 'text-ink-2',
  amount: 'text-ink',
  caption: 'text-ink-2',
  overline: 'text-ink-2',
  button: 'text-ink',
};

const TABULAR_DEFAULT: Record<TextVariant, boolean> = {
  display: true,
  amount: true,
  title: false,
  headline: false,
  body: false,
  label: false,
  caption: false,
  overline: false,
  button: false,
};

/**
 * Dynamic Type 상한. 히어로 숫자(display/amount)는 줄바꿈 방지로 작게 잡고,
 * 본문·캡션은 넉넉히 허용(저시력 접근성). 완전 비활성(allowFontScaling=false) 대신.
 */
const MAX_SCALE: Record<TextVariant, number> = {
  display: 1.2,
  title: 1.3,
  headline: 1.4,
  body: 1.5,
  label: 1.4,
  amount: 1.25,
  caption: 1.5,
  overline: 1.4,
  button: 1.3,
};

export interface TextProps extends RNTextProps {
  variant?: TextVariant;
  /** 자릿수 정렬(tabular-nums). 미지정 시 variant 기본값. */
  tabular?: boolean;
  className?: string;
}

export function Text({
  variant = 'body',
  tabular,
  className,
  style,
  ...props
}: TextProps) {
  const useTabular = tabular ?? TABULAR_DEFAULT[variant];
  return (
    <RNText
      maxFontSizeMultiplier={MAX_SCALE[variant]}
      className={cn(DEFAULT_COLOR[variant], className)}
      style={[
        STYLE[variant],
        useTabular ? { fontVariant: ['tabular-nums'] } : null,
        style,
      ]}
      {...props}
    />
  );
}
