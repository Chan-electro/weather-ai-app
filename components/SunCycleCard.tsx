import React from 'react';
import { View, Text } from 'react-native';
import { MotiView } from 'moti';
import { Ionicons } from '@expo/vector-icons';
import { GlassCard } from './ui/GlassCard';
import Svg, { Path, Circle, Defs, LinearGradient as SvgLG, Stop } from 'react-native-svg';

type Props = {
  sunrise: string;
  sunset: string;
};

export default function SunCycleCard({ sunrise, sunset }: Props) {
  const sunriseDate = new Date(sunrise);
  const sunsetDate = new Date(sunset);
  const now = new Date();

  const dayLength = sunsetDate.getTime() - sunriseDate.getTime();
  const elapsed = now.getTime() - sunriseDate.getTime();
  const progress = Math.max(0, Math.min(1, elapsed / dayLength));

  const arcWidth = 280;
  const arcHeight = 80;
  const sunX = arcWidth * progress;
  const sunY = arcHeight - Math.sin(progress * Math.PI) * arcHeight;

  function fmtTime(d: Date) {
    return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  }

  return (
    <MotiView
      from={{ opacity: 0, translateY: 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'spring', damping: 18, delay: 400 }}
      style={{ marginHorizontal: 16, marginTop: 16 }}
    >
      <GlassCard className="p-5">
        <View className="flex-row items-center mb-3">
          <Ionicons name="sunny" size={16} color="#fbbf24" />
          <Text className="text-muted-foreground text-xs font-bold uppercase tracking-wider ml-2">
            Sun Cycle
          </Text>
        </View>

        <View className="items-center my-2">
          <Svg width={arcWidth} height={arcHeight + 12} viewBox={`0 0 ${arcWidth} ${arcHeight + 12}`}>
            <Defs>
              <SvgLG id="sunArc" x1="0" y1="0" x2="1" y2="0">
                <Stop offset="0" stopColor="#fbbf24" stopOpacity="0.3" />
                <Stop offset="0.5" stopColor="#fbbf24" stopOpacity="0.8" />
                <Stop offset="1" stopColor="#f97316" stopOpacity="0.3" />
              </SvgLG>
            </Defs>
            <Path
              d={`M 0 ${arcHeight} Q ${arcWidth / 2} 0 ${arcWidth} ${arcHeight}`}
              stroke="url(#sunArc)"
              strokeWidth={2}
              fill="none"
              strokeDasharray="3 4"
            />
            {progress > 0 && progress < 1 ? (
              <Circle cx={sunX} cy={sunY} r={8} fill="#fbbf24" />
            ) : null}
            <Circle cx={0} cy={arcHeight} r={4} fill="#fbbf24" opacity={0.5} />
            <Circle cx={arcWidth} cy={arcHeight} r={4} fill="#f97316" opacity={0.5} />
          </Svg>
        </View>

        <View className="flex-row justify-between mt-1">
          <View>
            <Text className="text-muted-foreground text-xs">Sunrise</Text>
            <Text className="text-foreground font-semibold text-base">{fmtTime(sunriseDate)}</Text>
          </View>
          <View>
            <Text className="text-muted-foreground text-xs text-right">Sunset</Text>
            <Text className="text-foreground font-semibold text-base">{fmtTime(sunsetDate)}</Text>
          </View>
        </View>
      </GlassCard>
    </MotiView>
  );
}
