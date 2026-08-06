import { cva, type VariantProps } from 'class-variance-authority';
import { Pressable, type PressableProps } from 'react-native';

import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

const button = cva(
  'h-[54px] flex-row items-center justify-center rounded-field',
  {
    variants: {
      variant: {
        primary: 'bg-brand active:bg-brand-press',
        secondary: 'bg-secondary', // 차콜 #374151
        ghost: 'border border-border bg-transparent',
        danger: 'border border-down bg-transparent',
      },
    },
    defaultVariants: { variant: 'primary' },
  },
);

const labelColor: Record<
  NonNullable<VariantProps<typeof button>['variant']>,
  string
> = {
  primary: 'text-white',
  secondary: 'text-white',
  ghost: 'text-ink-2',
  danger: 'text-down-text',
};

export interface ButtonProps extends Omit<
  PressableProps,
  'children' | 'style'
> {
  variant?: VariantProps<typeof button>['variant'];
  title: string;
  className?: string;
}

export function Button({
  variant = 'primary',
  title,
  disabled,
  className,
  ...props
}: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      className={cn(button({ variant }), disabled && 'opacity-40', className)}
      style={({ pressed }) =>
        pressed && !disabled ? { transform: [{ scale: 0.985 }] } : undefined
      }
      {...props}
    >
      <Text variant="button" className={labelColor[variant ?? 'primary']}>
        {title}
      </Text>
    </Pressable>
  );
}
