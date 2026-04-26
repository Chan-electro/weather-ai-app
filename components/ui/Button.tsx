import React from 'react';
import { Pressable, Text, ActivityIndicator, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { MotiView } from 'moti';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

const buttonVariants = cva(
  'flex-row items-center justify-center rounded-xl active:opacity-80',
  {
    variants: {
      variant: {
        default: 'bg-primary',
        secondary: 'bg-secondary border border-border',
        ghost: 'bg-transparent',
        outline: 'bg-transparent border border-border',
        destructive: 'bg-destructive',
      },
      size: {
        default: 'h-12 px-5',
        sm: 'h-9 px-3',
        lg: 'h-14 px-6',
        icon: 'h-11 w-11',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  }
);

const textVariants = cva('text-base font-semibold', {
  variants: {
    variant: {
      default: 'text-primary-foreground',
      secondary: 'text-foreground',
      ghost: 'text-foreground',
      outline: 'text-foreground',
      destructive: 'text-white',
    },
  },
  defaultVariants: { variant: 'default' },
});

type Props = VariantProps<typeof buttonVariants> & {
  onPress?: () => void;
  children: React.ReactNode;
  loading?: boolean;
  disabled?: boolean;
  className?: string;
  textClassName?: string;
  haptic?: boolean;
  leftIcon?: React.ReactNode;
};

export function Button({
  variant,
  size,
  onPress,
  children,
  loading,
  disabled,
  className,
  textClassName,
  haptic = true,
  leftIcon,
}: Props) {
  function handlePress() {
    if (haptic) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress?.();
  }

  return (
    <MotiView
      from={{ scale: 1 }}
      animate={{ scale: disabled ? 0.98 : 1, opacity: disabled ? 0.5 : 1 }}
      transition={{ type: 'timing', duration: 150 }}
    >
      <Pressable
        onPress={handlePress}
        disabled={disabled || loading}
        className={cn(buttonVariants({ variant, size }), className)}
      >
        {loading ? (
          <ActivityIndicator color="#fff" size="small" />
        ) : (
          <View className="flex-row items-center gap-2">
            {leftIcon}
            {typeof children === 'string' ? (
              <Text className={cn(textVariants({ variant }), textClassName)}>{children}</Text>
            ) : (
              children
            )}
          </View>
        )}
      </Pressable>
    </MotiView>
  );
}
