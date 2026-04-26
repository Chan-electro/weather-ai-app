import React from 'react';
import { View, Text } from 'react-native';
import { MotiView } from 'moti';
import { Ionicons } from '@expo/vector-icons';
import { GlassCard } from './ui/GlassCard';

type Props = {
  aqi: number;
  pm25?: number;
};

function aqiCategory(value: number) {
  if (value <= 50) return { label: 'Good', color: '#22c55e', desc: 'Air quality is satisfactory' };
  if (value <= 100) return { label: 'Moderate', color: '#eab308', desc: 'Acceptable for most' };
  if (value <= 150) return { label: 'Unhealthy (Sensitive)', color: '#f97316', desc: 'Sensitive groups affected' };
  if (value <= 200) return { label: 'Unhealthy', color: '#ef4444', desc: 'Limit outdoor exposure' };
  if (value <= 300) return { label: 'Very Unhealthy', color: '#a855f7', desc: 'Avoid outdoor activity' };
  return { label: 'Hazardous', color: '#7f1d1d', desc: 'Health emergency' };
}

export default function AQICard({ aqi, pm25 }: Props) {
  const cat = aqiCategory(aqi);
  const pct = Math.min(aqi / 300, 1);

  return (
    <MotiView
      from={{ opacity: 0, translateY: 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'spring', damping: 18, delay: 350 }}
      style={{ marginHorizontal: 16, marginTop: 16 }}
    >
      <GlassCard className="p-5">
        <View className="flex-row items-center mb-4">
          <Ionicons name="leaf" size={16} color={cat.color} />
          <Text className="text-muted-foreground text-xs font-bold uppercase tracking-wider ml-2">
            Air Quality
          </Text>
          <View className="flex-1" />
          <Text className="text-foreground text-3xl font-bold" style={{ color: cat.color }}>
            {Math.round(aqi)}
          </Text>
        </View>

        <View className="h-2 bg-white/5 rounded-full overflow-hidden mb-3">
          <MotiView
            from={{ width: '0%' }}
            animate={{ width: `${pct * 100}%` }}
            transition={{ type: 'spring', damping: 18, delay: 700 }}
            style={{ height: '100%', backgroundColor: cat.color, borderRadius: 999 }}
          />
        </View>

        <View className="flex-row items-center justify-between">
          <Text className="font-semibold text-base" style={{ color: cat.color }}>
            {cat.label}
          </Text>
          {pm25 !== undefined ? (
            <Text className="text-muted-foreground text-xs">PM2.5: {pm25.toFixed(1)} μg/m³</Text>
          ) : null}
        </View>
        <Text className="text-muted-foreground text-xs mt-1.5">{cat.desc}</Text>
      </GlassCard>
    </MotiView>
  );
}
