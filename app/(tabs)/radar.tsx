import React, { useState } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { UrlTile, Marker, PROVIDER_DEFAULT } from 'react-native-maps';

import { useWeatherStore } from '../../store/weatherStore';
import { Colors, FontSize, Spacing } from '../../constants/theme';

// Open-Meteo provides precipitation tiles via Windy tiles (best free option)
const PRECIP_TILE_URL = 'https://tile.openweathermap.org/map/precipitation_new/{z}/{x}/{y}.png?appid=bd5e378503939ddaee76f12ad7a97608';

export default function RadarScreen() {
  const { coords } = useWeatherStore();
  const [mapError, setMapError] = useState(false);

  const region = coords
    ? {
        latitude: coords.latitude,
        longitude: coords.longitude,
        latitudeDelta: 3,
        longitudeDelta: 3,
      }
    : {
        latitude: 20,
        longitude: 0,
        latitudeDelta: 60,
        longitudeDelta: 60,
      };

  if (mapError) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <Text style={styles.heading}>Radar</Text>
        <View style={styles.fallback}>
          <Image
            source={{ uri: `https://tile.openweathermap.org/map/precipitation_new/3/4/3.png?appid=bd5e378503939ddaee76f12ad7a97608` }}
            style={styles.fallbackImg}
            resizeMode="cover"
          />
          <Text style={styles.fallbackLabel}>Regional precipitation map</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Text style={styles.heading}>Radar</Text>
      <View style={styles.mapContainer}>
        <MapView
          style={styles.map}
          provider={PROVIDER_DEFAULT}
          initialRegion={region}
          mapType="standard"
          onMapReady={() => setMapError(false)}
        >
          {coords && (
            <Marker
              coordinate={{ latitude: coords.latitude, longitude: coords.longitude }}
              title="Your Location"
              pinColor={Colors.accent.blue}
            />
          )}
          <UrlTile
            urlTemplate={PRECIP_TILE_URL}
            maximumZ={8}
            opacity={0.6}
            shouldReplaceMapContent={false}
          />
        </MapView>
        <View style={styles.legend}>
          <Text style={styles.legendText}>Precipitation overlay</Text>
        </View>
      </View>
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
  mapContainer: { flex: 1, margin: Spacing.md, borderRadius: 16, overflow: 'hidden' },
  map: { flex: 1 },
  legend: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  legendText: { color: '#fff', fontSize: FontSize.xs },
  fallback: { flex: 1, margin: Spacing.md, borderRadius: 16, overflow: 'hidden', alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.bg.secondary },
  fallbackImg: { width: '100%', height: 300 },
  fallbackLabel: { color: Colors.text.secondary, fontSize: FontSize.sm, marginTop: 12 },
});
