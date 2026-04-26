import React from 'react';
import { FlatList, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSize, Spacing } from '../constants/theme';
import { formatHour, formatTemp } from '../utils/formatters';
import { getWeatherInfo } from '../utils/weatherCodes';
import type { Units } from '../utils/formatters';
import type { WeatherData } from '../services/weather';

type Props = {
  hourly: WeatherData['hourly'];
  units: Units;
  isDay: boolean;
};

type HourItem = {
  time: string;
  temp: number;
  code: number;
  rain: number;
};

const ITEM_WIDTH = 72;

export default function HourlyScroll({ hourly, units, isDay }: Props) {
  const items: HourItem[] = hourly.time.slice(0, 24).map((t, i) => ({
    time: t,
    temp: hourly.temperature_2m[i],
    code: hourly.weather_code[i],
    rain: hourly.precipitation_probability[i],
  }));

  return (
    <View style={styles.wrapper}>
      <Text style={styles.heading}>Hourly</Text>
      <FlatList
        data={items}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.time}
        getItemLayout={(_, index) => ({ length: ITEM_WIDTH, offset: ITEM_WIDTH * index, index })}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => <HourCell item={item} units={units} isDay={isDay} />}
      />
    </View>
  );
}

function HourCell({ item, units, isDay }: { item: HourItem; units: Units; isDay: boolean }) {
  const info = getWeatherInfo(item.code, isDay);
  return (
    <View style={styles.cell}>
      <Text style={styles.time}>{formatHour(item.time)}</Text>
      <Ionicons name={info.icon as any} size={22} color={Colors.text.accent} style={styles.icon} />
      <Text style={styles.temp}>{formatTemp(item.temp, units)}</Text>
      {item.rain > 0 && (
        <Text style={styles.rain}>{item.rain}%</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginTop: Spacing.lg,
  },
  heading: {
    color: Colors.text.secondary,
    fontSize: FontSize.sm,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.sm,
  },
  list: {
    paddingHorizontal: Spacing.md,
    gap: 8,
  },
  cell: {
    width: ITEM_WIDTH - 8,
    backgroundColor: Colors.bg.card,
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 4,
  },
  time: {
    color: Colors.text.secondary,
    fontSize: FontSize.xs,
  },
  icon: { marginVertical: 2 },
  temp: {
    color: Colors.text.primary,
    fontSize: FontSize.sm,
    fontWeight: '600',
  },
  rain: {
    color: '#60a5fa',
    fontSize: FontSize.xs,
  },
});
