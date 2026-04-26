import React, { useEffect } from 'react';
import { View, Text } from 'react-native';
import { MotiView } from 'moti';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

type Props = {
  message: string;
  type?: 'rain' | 'heat' | 'aqi';
};

const ICONS = { rain: 'rainy', heat: 'thermometer', aqi: 'warning' } as const;
const COLORS = {
  rain: { glow: '#3b82f6', bg: 'bg-blue-500/15', border: 'border-blue-500/40', text: 'text-blue-100' },
  heat: { glow: '#f97316', bg: 'bg-orange-500/15', border: 'border-orange-500/40', text: 'text-orange-100' },
  aqi: { glow: '#ef4444', bg: 'bg-red-500/15', border: 'border-red-500/40', text: 'text-red-100' },
} as const;

export default function AlertBanner({ message, type = 'rain' }: Props) {
  const glow = useSharedValue(0);
  useEffect(() => {
    glow.value = withRepeat(
      withSequence(withTiming(1, { duration: 1500 }), withTiming(0, { duration: 1500 })),
      -1
    );
  }, []);

  const glowStyle = useAnimatedStyle(() => ({ opacity: 0.4 + glow.value * 0.4 }));
  const c = COLORS[type];

  return (
    <MotiView
      from={{ opacity: 0, translateY: -20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'spring', damping: 18 }}
      style={{ marginHorizontal: 16, marginTop: 8 }}
      className={`flex-row items-center gap-3 p-3.5 rounded-2xl border ${c.bg} ${c.border}`}
    >
      <Animated.View style={glowStyle}>
        <Ionicons name={ICONS[type]} size={20} color={c.glow} />
      </Animated.View>
      <Text className={`flex-1 text-sm leading-5 ${c.text}`}>{message}</Text>
    </MotiView>
  );
}
