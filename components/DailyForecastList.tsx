import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSize, Spacing } from '../constants/theme';
import { formatDayShort, formatTemp, isToday } from '../utils/formatters';
import { getWeatherInfo } from '../utils/weatherCodes';
import type { Units } from '../utils/formatters';
import type { WeatherData } from '../services/weather';

type Props = {
  daily: WeatherData['daily'];
  units: Units;
};

export default function DailyForecastList({ daily, units }: Props) {
  return (
    <View style={styles.container}>
      {daily.time.map((date, i) => {
        const info = getWeatherInfo(daily.weather_code[i]);
        const dayLabel = isToday(date) ? 'Today' : formatDayShort(date);
        return (
          <View key={date} style={[styles.row, i < daily.time.length - 1 && styles.rowBorder]}>
            <Text style={[styles.day, isToday(date) && styles.todayText]}>{dayLabel}</Text>
            <Ionicons name={info.icon as any} size={22} color={Colors.text.accent} />
            <Text style={styles.rain}>{daily.precipitation_probability_max[i]}%</Text>
            <View style={styles.temps}>
              <Text style={styles.hi}>{formatTemp(daily.temperature_2m_max[i], units)}</Text>
              <Text style={styles.lo}>{formatTemp(daily.temperature_2m_min[i], units)}</Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: Spacing.md,
    backgroundColor: Colors.bg.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: 14,
    gap: 8,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  day: {
    flex: 1,
    color: Colors.text.primary,
    fontSize: FontSize.base,
    fontWeight: '500',
  },
  todayText: {
    color: Colors.accent.blue,
  },
  rain: {
    color: '#60a5fa',
    fontSize: FontSize.sm,
    width: 36,
    textAlign: 'right',
  },
  temps: {
    flexDirection: 'row',
    gap: 8,
    minWidth: 90,
    justifyContent: 'flex-end',
  },
  hi: {
    color: Colors.text.primary,
    fontSize: FontSize.base,
    fontWeight: '600',
  },
  lo: {
    color: Colors.text.muted,
    fontSize: FontSize.base,
  },
});
