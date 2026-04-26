import React, { useState } from 'react';
import { View, Text, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MotiView } from 'moti';
import { Ionicons } from '@expo/vector-icons';

import Map from '../../components/Map';
import { useWeatherStore } from '../../store/weatherStore';
import AnimatedGradientBg from '../../components/AnimatedGradientBg';
import { GlassCard } from '../../components/ui/GlassCard';

const PRECIP_TILE_URL =
  'https://tile.openweathermap.org/map/precipitation_new/{z}/{x}/{y}.png?appid=bd5e378503939ddaee76f12ad7a97608';

export default function RadarScreen() {
  const { coords, city } = useWeatherStore();
  const [mapError, setMapError] = useState(false);

  const region = coords
    ? {
        latitude: coords.latitude,
        longitude: coords.longitude,
        latitudeDelta: 3,
        longitudeDelta: 3,
      }
    : { latitude: 20, longitude: 0, latitudeDelta: 60, longitudeDelta: 60 };

  return (
    <View className="flex-1 bg-background">
      <AnimatedGradientBg weatherCode={0} isDay={true}>
        <SafeAreaView className="flex-1" edges={['top']}>
          <MotiView
            from={{ opacity: 0, translateY: -10 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 500 }}
            className="px-5 pt-4 pb-3"
          >
            <Text className="text-muted-foreground text-xs uppercase tracking-wider font-semibold">
              {city || 'Live Weather Map'}
            </Text>
            <Text className="text-foreground text-3xl font-bold mt-1">Radar</Text>
          </MotiView>

          <MotiView
            from={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', damping: 18 }}
            style={{ flex: 1, marginHorizontal: 16, marginBottom: 16, borderRadius: 20, overflow: 'hidden' }}
          >
            {mapError ? (
              <View className="flex-1 items-center justify-center bg-secondary">
                <Image
                  source={{
                    uri: 'https://tile.openweathermap.org/map/precipitation_new/3/4/3.png?appid=bd5e378503939ddaee76f12ad7a97608',
                  }}
                  style={{ width: '100%', height: 300 }}
                  resizeMode="cover"
                />
                <Text className="text-muted-foreground text-sm mt-3">Regional precipitation map</Text>
              </View>
            ) : (
              <View className="flex-1 relative">
                <Map
                  region={region}
                  coords={coords}
                  url={PRECIP_TILE_URL}
                  setMapError={setMapError}
                />

                <MotiView
                  from={{ opacity: 0, translateY: 20 }}
                  animate={{ opacity: 1, translateY: 0 }}
                  transition={{ type: 'spring', delay: 600 }}
                  style={{ position: 'absolute', bottom: 12, left: 12, right: 12 }}
                >
                  <GlassCard className="px-3 py-2 flex-row items-center gap-2">
                    <Ionicons name="rainy" size={14} color="#60a5fa" />
                    <Text className="text-foreground text-xs">Precipitation overlay</Text>
                    <View className="flex-1" />
                    <View className="flex-row items-center gap-1">
                      <View className="w-2 h-2 rounded-full bg-blue-300" />
                      <View className="w-2 h-2 rounded-full bg-blue-500" />
                      <View className="w-2 h-2 rounded-full bg-purple-500" />
                    </View>
                  </GlassCard>
                </MotiView>
              </View>
            )}
          </MotiView>
        </SafeAreaView>
      </AnimatedGradientBg>
    </View>
  );
}
