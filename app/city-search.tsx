import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { MotiView } from 'moti';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { searchCities } from '../services/weather';
import { useWeatherStore } from '../store/weatherStore';
import { GlassCard } from '../components/ui/GlassCard';
import AnimatedGradientBg from '../components/AnimatedGradientBg';

type City = Awaited<ReturnType<typeof searchCities>>[number];

export default function CitySearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<City[]>([]);
  const [loading, setLoading] = useState(false);
  const { setCoords } = useWeatherStore();

  async function search(text: string) {
    setQuery(text);
    if (text.length < 2) {
      setResults([]);
      return;
    }
    setLoading(true);
    try {
      const cities = await searchCities(text);
      setResults(cities);
    } finally {
      setLoading(false);
    }
  }

  function selectCity(city: City) {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setCoords({ latitude: city.latitude, longitude: city.longitude }, city.name);
    router.back();
  }

  return (
    <View className="flex-1 bg-background">
      <AnimatedGradientBg weatherCode={0} isDay={true}>
        <SafeAreaView className="flex-1">
          <View className="flex-row items-center gap-2 px-4 pt-3 pb-3 border-b border-white/10">
            <Pressable
              onPress={() => router.back()}
              className="w-10 h-10 rounded-full items-center justify-center bg-white/10"
            >
              <Ionicons name="chevron-back" size={20} color="#f8fafc" />
            </Pressable>
            <View className="flex-1 flex-row items-center bg-white/10 border border-white/15 rounded-xl px-3">
              <Ionicons name="search" size={16} color="#94a3b8" />
              <TextInput
                className="flex-1 text-foreground py-3 ml-2"
                placeholder="Search city..."
                placeholderTextColor="#64748b"
                value={query}
                onChangeText={search}
                autoFocus
                returnKeyType="search"
              />
              {loading && <ActivityIndicator size="small" color="#38bdf8" />}
            </View>
          </View>

          <FlatList
            data={results}
            keyExtractor={(item) => String(item.id)}
            contentContainerStyle={{ padding: 16, gap: 8 }}
            ListEmptyComponent={
              !loading && query.length >= 2 ? (
                <View className="items-center mt-12 gap-2">
                  <Ionicons name="search-outline" size={32} color="#475569" />
                  <Text className="text-muted-foreground">No cities found</Text>
                </View>
              ) : query.length < 2 ? (
                <View className="items-center mt-12 gap-2">
                  <Ionicons name="globe-outline" size={32} color="#475569" />
                  <Text className="text-muted-foreground">Type to search worldwide</Text>
                </View>
              ) : null
            }
            renderItem={({ item, index }) => (
              <MotiView
                from={{ opacity: 0, translateY: 10 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ type: 'timing', duration: 250, delay: index * 30 }}
              >
                <Pressable onPress={() => selectCity(item)}>
                  <GlassCard className="px-4 py-3 flex-row items-center gap-3">
                    <View className="w-9 h-9 rounded-full bg-sky-500/20 items-center justify-center">
                      <Ionicons name="location" size={16} color="#38bdf8" />
                    </View>
                    <View className="flex-1">
                      <Text className="text-foreground font-semibold text-base">{item.name}</Text>
                      <Text className="text-muted-foreground text-xs mt-0.5">
                        {[item.admin1, item.country].filter(Boolean).join(', ')}
                      </Text>
                    </View>
                    <Ionicons name="chevron-forward" size={16} color="#64748b" />
                  </GlassCard>
                </Pressable>
              </MotiView>
            )}
          />
        </SafeAreaView>
      </AnimatedGradientBg>
    </View>
  );
}
