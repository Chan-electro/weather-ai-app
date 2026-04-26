import React from 'react';
import { FlatList, View, Text } from 'react-native';
import { MotiView } from 'moti';
import { Ionicons } from '@expo/vector-icons';
import { GlassCard } from './ui/GlassCard';
import AnimatedWeatherIcon from './AnimatedWeatherIcon';
import { formatHour, formatTemp } from '../utils/formatters';
import type { Units } from '../utils/formatters';
import type { WeatherData } from '../services/weather';

type Props = {
  hourly: WeatherData['hourly'];
  units: Units;
  isDay: boolean;
};

const ITEM_WIDTH = 78;

export default function HourlyScroll({ hourly, units, isDay }: Props) {
  const items = hourly.time.slice(0, 24).map((t, i) => ({
    time: t,
    temp: hourly.temperature_2m[i],
    code: hourly.weather_code[i],
    rain: hourly.precipitation_probability[i],
  }));

  return (
    <MotiView
      from={{ opacity: 0, translateY: 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'spring', damping: 18, delay: 300 }}
      style={{ marginTop: 24 }}
    >
      <View className="flex-row items-center px-4 mb-3">
        <Ionicons name="time-outline" size={14} color="#94a3b8" />
        <Text className="text-muted-foreground text-xs font-bold uppercase tracking-wider ml-1.5">
          Next 24 Hours
        </Text>
      </View>

      <View style={{ marginHorizontal: 16 }}>
        <GlassCard className="py-4">
          <FlatList
            data={items}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.time}
            getItemLayout={(_, index) => ({
              length: ITEM_WIDTH,
              offset: ITEM_WIDTH * index,
              index,
            })}
            contentContainerStyle={{ paddingHorizontal: 8, gap: 4 }}
            renderItem={({ item, index }) => (
              <HourCell item={item} units={units} isDay={isDay} index={index} />
            )}
          />
        </GlassCard>
      </View>
    </MotiView>
  );
}

function HourCell({
  item,
  units,
  isDay,
  index,
}: {
  item: { time: string; temp: number; code: number; rain: number };
  units: Units;
  isDay: boolean;
  index: number;
}) {
  const isNow = index === 0;

  return (
    <MotiView
      from={{ opacity: 0, translateY: 12 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 400, delay: 400 + index * 30 }}
      style={{ width: ITEM_WIDTH - 4 }}
      className="items-center py-3 px-2 rounded-xl"
    >
      <Text className={`text-xs ${isNow ? 'text-sky-400 font-bold' : 'text-muted-foreground'}`}>
        {isNow ? 'Now' : formatHour(item.time)}
      </Text>
      <View className="my-1">
        <AnimatedWeatherIcon code={item.code} isDay={isDay} size={36} />
      </View>
      <Text className="text-foreground font-semibold text-sm">
        {formatTemp(item.temp, units)}
      </Text>
      {item.rain > 0 ? (
        <View className="flex-row items-center mt-1 gap-0.5">
          <Ionicons name="water" size={10} color="#60a5fa" />
          <Text className="text-blue-400 text-xs">{item.rain}%</Text>
        </View>
      ) : (
        <View style={{ height: 14 }} />
      )}
    </MotiView>
  );
}
