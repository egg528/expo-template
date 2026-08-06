import type { ReactNode } from 'react';
import { TrendingUp } from 'lucide-react-native';
import { View } from 'react-native';

import { Text } from '@/components/ui/text';
import { THEME } from '@/lib/theme';

/** 빈/오류 상태. 아이콘 + 제목 + 설명 + (옵션)액션. */
export function EmptyState({
  title,
  description,
  action,
  icon,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
  icon?: ReactNode;
}) {
  return (
    <View className="items-center px-4 py-8">
      <View className="mb-[14px] h-[52px] w-[52px] items-center justify-center rounded-[16px] bg-sunken">
        {icon ?? <TrendingUp size={24} color={THEME.ink3} strokeWidth={1.6} />}
      </View>
      <Text variant="headline">{title}</Text>
      {description ? (
        <Text variant="body" className="mt-[5px] text-center text-ink-2">
          {description}
        </Text>
      ) : null}
      {action ? <View className="mt-5">{action}</View> : null}
    </View>
  );
}
