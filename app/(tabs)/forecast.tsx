import React from 'react';
import { View, Text, ActivityIndicator, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MotiView } from 'moti';

import { useWeather } from '../../hooks/useWeather';
import { useWeatherStore } from '../../store/weatherStore';
import DailyForecastList from '../../components/DailyForecastList';
import AnimatedGradientBg from '../../components/AnimatedGradientBg';

export default function ForecastScreen() {
  const { data, loading } = useWeather();
  const { units, city } = useWeatherStore();

  const code = data?.current.weather_code ?? 0;
  const isDay = data?.current.is_day === 1;

  return (
    <View className="flex-1 bg-background">
      <AnimatedGradientBg weatherCode={code} isDay={isDay}>
        <SafeAreaView className="flex-1" edges={['top']}>
          <MotiView
            from={{ opacity: 0, translateY: -10 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 500 }}
            className="px-5 pt-4 pb-3"
          >
            <Text className="text-muted-foreground text-xs uppercase tracking-wider font-semibold">
              {city || 'Your Location'}
            </Text>
            <Text className="text-foreground text-3xl font-bold mt-1">7-Day Forecast</Text>
          </MotiView>

          {loading && !data ? (
            <View className="flex-1 items-center justify-center">
              <ActivityIndicator color="#38bdf8" />
            </View>
          ) : data ? (
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingTop: 8, paddingBottom: 32 }}
            >
              <DailyForecastList daily={data.daily} units={units} />
            </ScrollView>
          ) : (
            <View className="flex-1 items-center justify-center">
              <Text className="text-muted-foreground">No forecast data yet.</Text>
            </View>
          )}
        </SafeAreaView>
      </AnimatedGradientBg>
    </View>
  );
}
