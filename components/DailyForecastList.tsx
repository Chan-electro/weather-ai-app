import React from 'react';
import { View, Text } from 'react-native';
import { MotiView } from 'moti';
import { Ionicons } from '@expo/vector-icons';
import AnimatedWeatherIcon from './AnimatedWeatherIcon';
import { GlassCard } from './ui/GlassCard';
import { formatDayShort, formatTempNum, isToday } from '../utils/formatters';
import { getWeatherInfo } from '../utils/weatherCodes';
import type { Units } from '../utils/formatters';
import type { WeatherData } from '../services/weather';

type Props = {
  daily: WeatherData['daily'];
  units: Units;
};

export default function DailyForecastList({ daily, units }: Props) {
  const allTemps = [...daily.temperature_2m_max, ...daily.temperature_2m_min];
  const minTemp = Math.min(...allTemps);
  const maxTemp = Math.max(...allTemps);
  const range = maxTemp - minTemp || 1;

  return (
    <View style={{ marginHorizontal: 16, gap: 8 }}>
      {daily.time.map((date, i) => {
        const info = getWeatherInfo(daily.weather_code[i]);
        const dayLabel = isToday(date) ? 'Today' : formatDayShort(date);
        const dayHi = daily.temperature_2m_max[i];
        const dayLo = daily.temperature_2m_min[i];
        const hiPct = ((dayHi - minTemp) / range) * 100;
        const loPct = ((dayLo - minTemp) / range) * 100;

        return (
          <MotiView
            key={date}
            from={{ opacity: 0, translateX: -20 }}
            animate={{ opacity: 1, translateX: 0 }}
            transition={{ type: 'spring', damping: 18, delay: i * 60 }}
          >
            <GlassCard className="p-4 flex-row items-center gap-3">
              <View style={{ width: 60 }}>
                <Text
                  className={`font-semibold text-base ${
                    isToday(date) ? 'text-sky-400' : 'text-foreground'
                  }`}
                >
                  {dayLabel}
                </Text>
              </View>

              <View className="w-9 h-9 items-center justify-center">
                <AnimatedWeatherIcon code={daily.weather_code[i]} size={36} />
              </View>

              <View className="flex-row items-center gap-1" style={{ width: 50 }}>
                <Ionicons name="water" size={11} color="#60a5fa" />
                <Text className="text-blue-400 text-xs font-medium">
                  {daily.precipitation_probability_max[i]}%
                </Text>
              </View>

              <View className="flex-1 flex-row items-center gap-2">
                <Text className="text-muted-foreground text-sm">
                  {formatTempNum(dayLo, units)}°
                </Text>
                <View className="flex-1 h-1.5 bg-white/10 rounded-full relative">
                  <MotiView
                    from={{ width: '0%', opacity: 0 }}
                    animate={{
                      width: `${Math.max(8, hiPct - loPct)}%`,
                      opacity: 1,
                    }}
                    transition={{ type: 'spring', damping: 20, delay: 200 + i * 60 }}
                    style={{
                      position: 'absolute',
                      left: `${loPct}%`,
                      top: 0,
                      bottom: 0,
                      borderRadius: 999,
                      backgroundColor: '#38bdf8',
                    }}
                  />
                </View>
                <Text className="text-foreground text-sm font-semibold">
                  {formatTempNum(dayHi, units)}°
                </Text>
              </View>
            </GlassCard>
          </MotiView>
        );
      })}
    </View>
  );
}
