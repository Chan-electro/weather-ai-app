import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, FontSize, Spacing } from '../../constants/theme';

export default function RadarScreenWeb() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Text style={styles.heading}>Radar</Text>
      <View style={styles.fallback}>
        <Image
          source={{ uri: `https://tile.openweathermap.org/map/precipitation_new/3/4/3.png?appid=bd5e378503939ddaee76f12ad7a97608` }}
          style={styles.fallbackImg}
          resizeMode="cover"
        />
        <Text style={styles.fallbackLabel}>Interactive Map is not available on Web</Text>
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
  fallback: { 
    flex: 1, 
    margin: Spacing.md, 
    borderRadius: 16, 
    overflow: 'hidden', 
    alignItems: 'center', 
    justifyContent: 'center', 
    backgroundColor: Colors.bg.secondary 
  },
  fallbackImg: { width: '100%', height: 300 },
  fallbackLabel: { color: Colors.text.secondary, fontSize: FontSize.sm, marginTop: 12 },
});
