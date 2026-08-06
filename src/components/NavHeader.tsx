import { router } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, View } from 'react-native';

import { Text } from '@/components/ui/text';
import { THEME } from '@/lib/theme';

/** 서브 화면 상단: 뒤로가기 + (선택)제목 + (선택)우측 액션. (expo-router 기본 헤더는 끔) */
export function NavHeader({
  title,
  right,
}: {
  title?: string;
  right?: ReactNode;
}) {
  const { t } = useTranslation();
  return (
    <View className="flex-row items-center px-2 pb-1 pt-1" style={{ gap: 2 }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t('common.back')}
        onPress={() => router.back()}
        hitSlop={8}
        className="h-10 w-10 items-center justify-center"
      >
        <ChevronLeft size={26} color={THEME.ink} strokeWidth={2.2} />
      </Pressable>
      {title ? <Text variant="title">{title}</Text> : null}
      {right ? (
        <>
          <View className="flex-1" />
          <View className="pr-2">{right}</View>
        </>
      ) : null}
    </View>
  );
}
