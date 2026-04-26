import React from 'react';
import { View, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { cn } from '../../utils/cn';

type Props = {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
};

export function GlassCard({ children, className, intensity = 40 }: Props) {
  if (Platform.OS === 'android') {
    return (
      <View
        className={cn(
          'bg-white/[0.06] border border-white/10 rounded-2xl overflow-hidden',
          className
        )}
      >
        {children}
      </View>
    );
  }

  return (
    <BlurView
      intensity={intensity}
      tint="dark"
      className={cn(
        'border border-white/10 rounded-2xl overflow-hidden',
        className
      )}
    >
      {children}
    </BlurView>
  );
}
