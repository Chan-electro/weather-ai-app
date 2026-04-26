import React from 'react';
import { View, Text } from 'react-native';
import { MotiView } from 'moti';
import { Ionicons } from '@expo/vector-icons';
import { GlassCard } from './ui/GlassCard';
import AnimatedWeatherIcon from './AnimatedWeatherIcon';
import AnimatedTemp from './AnimatedTemp';
import { getWeatherInfo } from '../utils/weatherCodes';
import { formatTempNum, formatTemp, formatWind, formatPercent } from '../utils/formatters';
import type { Units } from '../utils/formatters';
import type { WeatherData } from '../services/weather';

type Props = {
  current: WeatherData['current'];
  daily: WeatherData['daily'];
  units: Units;
};

export default function CurrentWeatherCard({ current, daily, units }: Props) {
  const info = getWeatherInfo(current.weather_code, current.is_day === 1);
  const tempNum = formatTempNum(current.temperature_2m, units);
  const unit = units === 'metric' ? '°' : '°';

  return (
    <MotiView
      from={{ opacity: 0, translateY: 30 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'spring', damping: 18, stiffness: 120, delay: 100 }}
      style={{ marginHorizontal: 16, marginTop: 8 }}
    >
      <GlassCard className="p-6">
        <View className="items-center">
          <AnimatedWeatherIcon
            code={current.weather_code}
            isDay={current.is_day === 1}
            size={160}
          />

          <View className="flex-row items-baseline mt-2">
            <AnimatedTemp
              value={tempNum}
              unit={unit}
              style={{
                fontSize: 96,
                fontWeight: '200',
                color: '#f8fafc',
                letterSpacing: -4,
              }}
            />
          </View>

          <MotiView
            from={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ type: 'timing', duration: 600, delay: 400 }}
          >
            <Text className="text-xl font-medium text-foreground/90 mt-1">{info.label}</Text>
          </MotiView>

          <MotiView
            from={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ type: 'timing', duration: 600, delay: 500 }}
          >
            <Text className="text-sm text-foreground/60 mt-0.5">
              Feels like {formatTemp(current.apparent_temperature, units)}
            </Text>
          </MotiView>
        </View>

        <View className="flex-row justify-around mt-6 pt-5 border-t border-white/10">
          <Stat
            icon="arrow-up-circle"
            color="#fca5a5"
            label={formatTemp(daily.temperature_2m_max[0], units)}
            sub="High"
            delay={600}
          />
          <Stat
            icon="arrow-down-circle"
            color="#93c5fd"
            label={formatTemp(daily.temperature_2m_min[0], units)}
            sub="Low"
            delay={700}
          />
          <Stat
            icon="water"
            color="#60a5fa"
            label={formatPercent(current.relative_humidity_2m)}
            sub="Humidity"
            delay={800}
          />
          <Stat
            icon="speedometer"
            color="#a78bfa"
            label={formatWind(current.wind_speed_10m, units)}
            sub="Wind"
            delay={900}
          />
        </View>
      </GlassCard>
    </MotiView>
  );
}

function Stat({
  icon,
  color,
  label,
  sub,
  delay,
}: {
  icon: any;
  color: string;
  label: string;
  sub: string;
  delay: number;
}) {
  return (
    <MotiView
      from={{ opacity: 0, translateY: 10 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 400, delay }}
      className="items-center gap-1"
    >
      <Ionicons name={icon} size={20} color={color} />
      <Text className="text-foreground font-semibold text-base">{label}</Text>
      <Text className="text-muted-foreground text-xs">{sub}</Text>
    </MotiView>
  );
}
