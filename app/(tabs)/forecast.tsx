import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useWeather } from '../../hooks/useWeather';
import { useWeatherStore } from '../../store/weatherStore';
import DailyForecastList from '../../components/DailyForecastList';
import { Colors, FontSize, Spacing } from '../../constants/theme';

export default function ForecastScreen() {
  const { data, loading } = useWeather();
  const { units } = useWeatherStore();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Text style={styles.heading}>7-Day Forecast</Text>

      {loading && !data ? (
        <View style={styles.center}>
          <ActivityIndicator color={Colors.accent.blue} />
        </View>
      ) : data ? (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          <DailyForecastList daily={data.daily} units={units} />
          <View style={{ height: Spacing.xl }} />
        </ScrollView>
      ) : (
        <View style={styles.center}>
          <Text style={styles.empty}>No forecast data yet.</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg.primary },
  heading: {
    color: Colors.text.primary,
    fontSize: FontSize['2xl'],
    fontWeight: '700',
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  scroll: { paddingTop: Spacing.sm },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  empty: { color: Colors.text.secondary, fontSize: FontSize.base },
});
