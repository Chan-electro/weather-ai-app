import React from 'react';
import { View, Text } from 'react-native';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

const badgeVariants = cva('flex-row items-center px-2.5 py-1 rounded-full', {
  variants: {
    variant: {
      default: 'bg-primary',
      secondary: 'bg-secondary',
      outline: 'border border-border bg-transparent',
      success: 'bg-emerald-500/20',
      warning: 'bg-amber-500/20',
      destructive: 'bg-red-500/20',
    },
  },
  defaultVariants: { variant: 'default' },
});

const textVariants = cva('text-xs font-semibold', {
  variants: {
    variant: {
      default: 'text-primary-foreground',
      secondary: 'text-foreground',
      outline: 'text-foreground',
      success: 'text-emerald-400',
      warning: 'text-amber-400',
      destructive: 'text-red-400',
    },
  },
  defaultVariants: { variant: 'default' },
});

type Props = VariantProps<typeof badgeVariants> & {
  children: React.ReactNode;
  className?: string;
  leftIcon?: React.ReactNode;
};

export function Badge({ variant, children, className, leftIcon }: Props) {
  return (
    <View className={cn(badgeVariants({ variant }), className)}>
      {leftIcon ? <View className="mr-1">{leftIcon}</View> : null}
      <Text className={textVariants({ variant })}>{children}</Text>
    </View>
  );
}
