import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, FontSize, Spacing } from '../constants/theme';
import { formatTemp, formatWind, formatPercent } from '../utils/formatters';
import { getWeatherInfo } from '../utils/weatherCodes';
import type { Units } from '../utils/formatters';
import type { WeatherData } from '../services/weather';

type Props = {
  current: WeatherData['current'];
  daily: WeatherData['daily'];
  units: Units;
};

export default function CurrentWeatherCard({ current, daily, units }: Props) {
  const info = getWeatherInfo(current.weather_code, current.is_day === 1);
  const gradients = current.is_day
    ? (current.weather_code <= 3 ? Colors.gradient.clear : Colors.gradient.cloudy)
    : Colors.gradient.night;

  return (
    <LinearGradient colors={gradients as [string, string]} style={styles.container} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
      <View style={styles.top}>
        <Ionicons name={info.icon as any} size={72} color="#fff" style={styles.icon} />
        <Text style={styles.temp}>{formatTemp(current.temperature_2m, units)}</Text>
      </View>

      <Text style={styles.condition}>{info.label}</Text>
      <Text style={styles.feelsLike}>Feels like {formatTemp(current.apparent_temperature, units)}</Text>

      <View style={styles.stats}>
        <Stat icon="arrow-up" label={formatTemp(daily.temperature_2m_max[0], units)} />
        <Stat icon="arrow-down" label={formatTemp(daily.temperature_2m_min[0], units)} />
        <Stat icon="water" label={formatPercent(current.relative_humidity_2m)} />
        <Stat icon="speedometer" label={formatWind(current.wind_speed_10m, units)} />
      </View>
    </LinearGradient>
  );
}

function Stat({ icon, label }: { icon: string; label: string }) {
  return (
    <View style={styles.stat}>
      <Ionicons name={icon as any} size={14} color="rgba(255,255,255,0.7)" />
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    padding: Spacing.lg,
    marginHorizontal: Spacing.md,
    marginTop: Spacing.sm,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  icon: { opacity: 0.9 },
  temp: {
    fontSize: 72,
    fontWeight: '200',
    color: '#fff',
    letterSpacing: -2,
  },
  condition: {
    fontSize: FontSize.xl,
    color: 'rgba(255,255,255,0.9)',
    fontWeight: '500',
    marginTop: Spacing.sm,
  },
  feelsLike: {
    fontSize: FontSize.sm,
    color: 'rgba(255,255,255,0.6)',
    marginTop: 2,
  },
  stats: {
    flexDirection: 'row',
    marginTop: Spacing.md,
    gap: 16,
    flexWrap: 'wrap',
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statLabel: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: FontSize.sm,
    fontWeight: '500',
  },
});
