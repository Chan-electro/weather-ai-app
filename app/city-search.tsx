import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  SafeAreaView,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { searchCities } from '../services/weather';
import { useWeatherStore } from '../store/weatherStore';
import { Colors, FontSize, Spacing } from '../constants/theme';

type City = Awaited<ReturnType<typeof searchCities>>[number];

export default function CitySearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<City[]>([]);
  const [loading, setLoading] = useState(false);
  const { setCoords } = useWeatherStore();

  async function search(text: string) {
    setQuery(text);
    if (text.length < 2) { setResults([]); return; }
    setLoading(true);
    try {
      const cities = await searchCities(text);
      setResults(cities);
    } finally {
      setLoading(false);
    }
  }

  function selectCity(city: City) {
    setCoords({ latitude: city.latitude, longitude: city.longitude }, city.name);
    router.back();
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.back}>
          <Ionicons name="chevron-back" size={24} color={Colors.text.primary} />
        </TouchableOpacity>
        <TextInput
          style={styles.input}
          placeholder="Search city..."
          placeholderTextColor={Colors.text.muted}
          value={query}
          onChangeText={search}
          autoFocus
          returnKeyType="search"
        />
        {loading && <ActivityIndicator size="small" color={Colors.accent.blue} />}
      </View>

      <FlatList
        data={results}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.result} onPress={() => selectCity(item)}>
            <Ionicons name="location-outline" size={18} color={Colors.text.muted} />
            <View style={styles.resultText}>
              <Text style={styles.city}>{item.name}</Text>
              <Text style={styles.country}>{[item.admin1, item.country].filter(Boolean).join(', ')}</Text>
            </View>
          </TouchableOpacity>
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg.primary },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    gap: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  back: { padding: 4 },
  input: {
    flex: 1,
    color: Colors.text.primary,
    fontSize: FontSize.base,
    backgroundColor: Colors.bg.secondary,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  result: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: Spacing.md,
    paddingVertical: 14,
  },
  resultText: { flex: 1 },
  city: { color: Colors.text.primary, fontSize: FontSize.base, fontWeight: '500' },
  country: { color: Colors.text.secondary, fontSize: FontSize.sm, marginTop: 2 },
  separator: { height: 1, backgroundColor: Colors.border, marginLeft: Spacing.md },
});
