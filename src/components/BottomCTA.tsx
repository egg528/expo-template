import { Children, type ReactNode } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { cn } from '@/lib/utils';

/**
 * 하단 고정 CTA 바. SafeArea 하단 여백 처리.
 * 자식(Button)을 각각 flex-1로 감싸 동일 너비를 보장 — 단일이면 꽉 차고, 2개면 1:1.
 */
export function BottomCTA({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const insets = useSafeAreaInsets();
  return (
    <View
      className={cn('flex-row bg-background px-5 pt-3', className)}
      style={{ gap: 10, paddingBottom: insets.bottom + 12 }}
    >
      {Children.map(children, (child, i) => (
        <View key={i} className="flex-1">
          {child}
        </View>
      ))}
    </View>
  );
}
