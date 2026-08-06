import { Pressable, View } from 'react-native';

import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

export interface SegmentedOption<T extends string> {
  label: string;
  value: T;
}

/** 분절 선택 (기간 1달/3달/1년/전체 등). pill 트랙 + 선택 캡슐. */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
}: {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <View className="flex-row rounded-full bg-sunken p-1" style={{ gap: 2 }}>
      {options.map((o) => {
        const on = o.value === value;
        return (
          <Pressable
            key={o.value}
            accessibilityRole="button"
            accessibilityState={{ selected: on }}
            onPress={() => onChange(o.value)}
            style={{ minHeight: 36 }}
            className={cn(
              'flex-1 items-center justify-center rounded-full py-2',
              on && 'bg-surface',
            )}
          >
            <Text
              className={on ? 'text-ink' : 'text-ink-2'}
              style={{
                fontFamily: on ? 'Pretendard-SemiBold' : 'Pretendard-Medium',
                fontSize: 14,
              }}
            >
              {o.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
