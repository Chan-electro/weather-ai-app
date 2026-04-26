import React, { useEffect } from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
} from 'react-native-reanimated';

type Props = {
  weatherCode: number;
  isDay: boolean;
  children: React.ReactNode;
  style?: ViewStyle;
};

const AnimatedLG = Animated.createAnimatedComponent(LinearGradient);

function getGradient(code: number, isDay: boolean): [string, string, string] {
  if (!isDay) return ['#0f172a', '#1e1b4b', '#020617'];
  if (code === 0 || code === 1) return ['#0284c7', '#38bdf8', '#0c4a6e'];
  if (code === 2) return ['#0369a1', '#475569', '#0f172a'];
  if (code === 3 || code === 45 || code === 48) return ['#475569', '#334155', '#0f172a'];
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82))
    return ['#1e3a8a', '#1e293b', '#020617'];
  if (code >= 71 && code <= 86) return ['#475569', '#cbd5e1', '#1e293b'];
  if (code >= 95) return ['#312e81', '#1e1b4b', '#020617'];
  return ['#0f172a', '#1e293b', '#020617'];
}

export default function AnimatedGradientBg({ weatherCode, isDay, children, style }: Props) {
  const colors = getGradient(weatherCode, isDay);
  const shift = useSharedValue(0);

  useEffect(() => {
    shift.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 8000, easing: Easing.inOut(Easing.ease) }),
        withTiming(0, { duration: 8000, easing: Easing.inOut(Easing.ease) })
      ),
      -1
    );
  }, []);

  const orbStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: shift.value * 40 - 20 },
      { translateY: shift.value * 60 - 30 },
    ],
    opacity: 0.4 + shift.value * 0.2,
  }));

  return (
    <View style={[StyleSheet.absoluteFill, style]}>
      <LinearGradient
        colors={colors}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />
      <Animated.View
        pointerEvents="none"
        style={[
          {
            position: 'absolute',
            top: -80,
            right: -80,
            width: 280,
            height: 280,
            borderRadius: 140,
            backgroundColor: colors[0],
          },
          orbStyle,
        ]}
      />
      <Animated.View
        pointerEvents="none"
        style={[
          {
            position: 'absolute',
            bottom: -60,
            left: -60,
            width: 220,
            height: 220,
            borderRadius: 110,
            backgroundColor: colors[1],
            opacity: 0.3,
          },
          orbStyle,
        ]}
      />
      {children}
    </View>
  );
}
