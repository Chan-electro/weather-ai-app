import React, { useEffect } from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  RefreshControl,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';

import { useLocation } from '../../hooks/useLocation';
import { useWeather } from '../../hooks/useWeather';
import { useAISummary } from '../../hooks/useAISummary';
import { useWeatherStore } from '../../store/weatherStore';
import { scheduleWeatherAlerts, requestNotificationPermission } from '../../services/notifications';

import LocationHeader from '../../components/LocationHeader';
import CurrentWeatherCard from '../../components/CurrentWeatherCard';
import AISummaryCard from '../../components/AISummaryCard';
import HourlyScroll from '../../components/HourlyScroll';
import AlertBanner from '../../components/AlertBanner';

import { Colors, Spacing, FontSize } from '../../constants/theme';

export default function HomeScreen() {
  const { status, requestLocation } = useLocation();
  const { data, loading, error, refresh } = useWeather();
  const { summary, loading: aiLoading } = useAISummary(data);
  const { city, units } = useWeatherStore();

  useEffect(() => {
    if (data) {
      requestNotificationPermission().then((granted) => {
        if (granted) scheduleWeatherAlerts(data);
      });
    }
  }, [data]);

  if (status === 'requesting') {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color={Colors.accent.blue} />
        <Text style={styles.loadingText}>Locating you…</Text>
      </SafeAreaView>
    );
  }

  if (status === 'denied') {
    return (
      <SafeAreaView style={styles.center}>
        <Text style={styles.emptyTitle}>Location Required</Text>
        <Text style={styles.emptySubtitle}>Allow location or search for a city.</Text>
        <TouchableOpacity style={styles.btn} onPress={() => router.push('/city-search')}>
          <Text style={styles.btnText}>Search City</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.btn, styles.btnSecondary]} onPress={requestLocation}>
          <Text style={styles.btnText}>Try Again</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  if (loading && !data) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color={Colors.accent.blue} />
        <Text style={styles.loadingText}>Loading weather…</Text>
      </SafeAreaView>
    );
  }

  if (error && !data) {
    return (
      <SafeAreaView style={styles.center}>
        <Text style={styles.emptyTitle}>Connection Error</Text>
        <Text style={styles.emptySubtitle}>{error}</Text>
        <TouchableOpacity style={styles.btn} onPress={refresh}>
          <Text style={styles.btnText}>Retry</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const rainNext6h = data
    ? Math.max(...data.hourly.precipitation_probability.slice(0, 6))
    : 0;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={refresh}
            tintColor={Colors.accent.blue}
          />
        }
      >
        <LocationHeader
          city={city}
          status={status}
          onChangeLocation={() => router.push('/city-search')}
        />

        {rainNext6h >= 70 && (
          <AlertBanner
            type="rain"
            message={`Rain likely in next 6 hours (${rainNext6h}%). Grab an umbrella.`}
          />
        )}

        {data && (
          <>
            <CurrentWeatherCard
              current={data.current}
              daily={data.daily}
              units={units}
            />
            <AISummaryCard summary={summary} loading={aiLoading} />
            <HourlyScroll
              hourly={data.hourly}
              units={units}
              isDay={data.current.is_day === 1}
            />
          </>
        )}

        <View style={{ height: Spacing.xl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg.primary },
  scroll: { flexGrow: 1 },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.bg.primary,
    gap: 12,
    padding: Spacing.xl,
  },
  loadingText: { color: Colors.text.secondary, fontSize: FontSize.base, marginTop: 8 },
  emptyTitle: { color: Colors.text.primary, fontSize: FontSize.xl, fontWeight: '600' },
  emptySubtitle: { color: Colors.text.secondary, fontSize: FontSize.base, textAlign: 'center' },
  btn: {
    backgroundColor: Colors.accent.blue,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 8,
    minWidth: 160,
    alignItems: 'center',
  },
  btnSecondary: { backgroundColor: Colors.bg.card },
  btnText: { color: '#fff', fontSize: FontSize.base, fontWeight: '600' },
});
