import { View, type ViewProps } from 'react-native';

import { cn } from '@/lib/utils';

/**
 * 섹션 카드. 테두리·그림자 없이 흰 surface가 쿨그레이 배경 위에 값 차이로 떠 보임.
 * overflow-hidden 으로 내부 행의 헤어라인이 radius에 맞춰 잘려요.
 */
export function Card({
  className,
  ...props
}: ViewProps & { className?: string }) {
  return (
    <View
      className={cn('overflow-hidden rounded-card bg-surface', className)}
      {...props}
    />
  );
}
