import React, { useEffect } from 'react';
import {
  ScrollView,
  View,
  Text,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { MotiView } from 'moti';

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
import AQICard from '../../components/AQICard';
import SunCycleCard from '../../components/SunCycleCard';
import AnimatedGradientBg from '../../components/AnimatedGradientBg';
import { Button } from '../../components/ui/Button';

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
      <View className="flex-1 bg-background">
        <AnimatedGradientBg weatherCode={0} isDay={true}>
          <SafeAreaView className="flex-1 items-center justify-center gap-3">
            <MotiView
              from={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring' }}
            >
              <ActivityIndicator size="large" color="#38bdf8" />
            </MotiView>
            <Text className="text-foreground/80 text-base mt-3">Locating you…</Text>
          </SafeAreaView>
        </AnimatedGradientBg>
      </View>
    );
  }

  if (status === 'denied') {
    return (
      <View className="flex-1 bg-background">
        <AnimatedGradientBg weatherCode={0} isDay={true}>
          <SafeAreaView className="flex-1 items-center justify-center gap-3 px-8">
            <MotiView
              from={{ opacity: 0, translateY: 20 }}
              animate={{ opacity: 1, translateY: 0 }}
              transition={{ type: 'spring', damping: 18 }}
              className="items-center gap-3"
            >
              <Text className="text-foreground text-2xl font-bold">Location Required</Text>
              <Text className="text-foreground/70 text-base text-center">
                Allow location access or search for a city.
              </Text>
              <View className="gap-2 mt-3 w-full">
                <Button onPress={() => router.push('/city-search')}>Search City</Button>
                <Button variant="secondary" onPress={requestLocation}>Try Again</Button>
              </View>
            </MotiView>
          </SafeAreaView>
        </AnimatedGradientBg>
      </View>
    );
  }

  if (loading && !data) {
    return (
      <View className="flex-1 bg-background">
        <AnimatedGradientBg weatherCode={0} isDay={true}>
          <SafeAreaView className="flex-1 items-center justify-center gap-3">
            <ActivityIndicator size="large" color="#38bdf8" />
            <Text className="text-foreground/80 text-base mt-3">Loading weather…</Text>
          </SafeAreaView>
        </AnimatedGradientBg>
      </View>
    );
  }

  if (error && !data) {
    return (
      <View className="flex-1 bg-background">
        <AnimatedGradientBg weatherCode={0} isDay={true}>
          <SafeAreaView className="flex-1 items-center justify-center gap-3 px-8">
            <Text className="text-foreground text-2xl font-bold">Connection Error</Text>
            <Text className="text-foreground/70 text-base text-center">{error}</Text>
            <Button onPress={refresh} className="mt-3">Retry</Button>
          </SafeAreaView>
        </AnimatedGradientBg>
      </View>
    );
  }

  const rainNext6h = data
    ? Math.max(...data.hourly.precipitation_probability.slice(0, 6))
    : 0;
  const isDay = data?.current.is_day === 1;
  const code = data?.current.weather_code ?? 0;

  return (
    <View className="flex-1 bg-background">
      <AnimatedGradientBg weatherCode={code} isDay={isDay}>
        <SafeAreaView className="flex-1" edges={['top']}>
          <ScrollView
            contentContainerStyle={{ flexGrow: 1, paddingBottom: 32 }}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl
                refreshing={loading}
                onRefresh={refresh}
                tintColor="#38bdf8"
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
                  isDay={isDay}
                />
                {data.aqi && data.aqi.current.us_aqi > 0 && (
                  <AQICard aqi={data.aqi.current.us_aqi} pm25={data.aqi.current.pm2_5} />
                )}
                {data.daily.sunrise[0] && data.daily.sunset[0] && (
                  <SunCycleCard
                    sunrise={data.daily.sunrise[0]}
                    sunset={data.daily.sunset[0]}
                  />
                )}
              </>
            )}
          </ScrollView>
        </SafeAreaView>
      </AnimatedGradientBg>
    </View>
  );
}
