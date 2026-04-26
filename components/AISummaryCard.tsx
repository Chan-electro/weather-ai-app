import React, { useEffect } from 'react';
import { View, Text } from 'react-native';
import { MotiView } from 'moti';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
} from 'react-native-reanimated';
import { GlassCard } from './ui/GlassCard';
import { Badge } from './ui/Badge';

type Props = {
  summary: string;
  loading: boolean;
};

export default function AISummaryCard({ summary, loading }: Props) {
  const shimmer = useSharedValue(0);
  const sparkleRotate = useSharedValue(0);

  useEffect(() => {
    shimmer.value = withRepeat(
      withTiming(1, { duration: 2000, easing: Easing.linear }),
      -1
    );
    sparkleRotate.value = withRepeat(
      withSequence(
        withTiming(20, { duration: 1500 }),
        withTiming(-20, { duration: 1500 })
      ),
      -1
    );
  }, []);

  const shimmerStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: -300 + shimmer.value * 600 }],
  }));

  const sparkleStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${sparkleRotate.value}deg` }, { scale: 1 + Math.abs(sparkleRotate.value) / 100 }],
  }));

  return (
    <MotiView
      from={{ opacity: 0, translateY: 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'spring', damping: 18, delay: 200 }}
      style={{ marginHorizontal: 16, marginTop: 16 }}
    >
      <GlassCard className="overflow-hidden">
        <View
          style={{ position: 'absolute', inset: 0 }}
          pointerEvents="none"
        >
          <LinearGradient
            colors={['rgba(14,165,233,0.08)', 'rgba(168,85,247,0.05)', 'rgba(14,165,233,0.08)']}
            style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />
        </View>

        <View className="p-5">
          <View className="flex-row items-center mb-3">
            <Animated.View style={sparkleStyle}>
              <Ionicons name="sparkles" size={16} color="#38bdf8" />
            </Animated.View>
            <Text className="text-sky-400 text-xs font-bold uppercase tracking-wider ml-2">
              AI Insight
            </Text>
            <View className="flex-1" />
            <Badge variant="outline" className="border-sky-500/30">
              Claude Haiku
            </Badge>
          </View>

          {loading ? (
            <View className="gap-2 overflow-hidden relative">
              <SkeletonLine width="100%" />
              <SkeletonLine width="85%" />
              <Animated.View
                style={[
                  {
                    position: 'absolute',
                    top: 0,
                    bottom: 0,
                    width: 100,
                    backgroundColor: 'rgba(255,255,255,0.06)',
                  },
                  shimmerStyle,
                ]}
              />
            </View>
          ) : summary ? (
            <MotiView
              from={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ type: 'timing', duration: 600 }}
            >
              <Text className="text-foreground text-base leading-6">{summary}</Text>
            </MotiView>
          ) : null}
        </View>
      </GlassCard>
    </MotiView>
  );
}

function SkeletonLine({ width }: { width: string }) {
  return (
    <View
      style={{
        height: 14,
        width: width as any,
        borderRadius: 7,
        backgroundColor: 'rgba(255,255,255,0.08)',
      }}
    />
  );
}
