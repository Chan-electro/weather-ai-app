import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Switch,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { useWeatherStore } from '../../store/weatherStore';
import { requestNotificationPermission } from '../../services/notifications';
import { Colors, FontSize, Spacing } from '../../constants/theme';

export default function SettingsScreen() {
  const { units, setUnits } = useWeatherStore();
  const [notifEnabled, setNotifEnabled] = useState(false);

  async function toggleNotif(val: boolean) {
    if (val) {
      const ok = await requestNotificationPermission();
      setNotifEnabled(ok);
    } else {
      setNotifEnabled(false);
    }
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Text style={styles.heading}>Settings</Text>

      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Location */}
        <Text style={styles.sectionLabel}>LOCATION</Text>
        <View style={styles.card}>
          <TouchableOpacity style={styles.row} onPress={() => router.push('/city-search')}>
            <Ionicons name="search" size={20} color={Colors.text.secondary} />
            <Text style={styles.rowLabel}>Search City</Text>
            <Ionicons name="chevron-forward" size={18} color={Colors.text.muted} />
          </TouchableOpacity>
        </View>

        {/* Units */}
        <Text style={styles.sectionLabel}>UNITS</Text>
        <View style={styles.card}>
          <TouchableOpacity
            style={[styles.row, units === 'metric' && styles.rowActive]}
            onPress={() => setUnits('metric')}
          >
            <Text style={styles.rowLabel}>Celsius (°C)</Text>
            {units === 'metric' && <Ionicons name="checkmark" size={20} color={Colors.accent.blue} />}
          </TouchableOpacity>
          <View style={styles.divider} />
          <TouchableOpacity
            style={[styles.row, units === 'imperial' && styles.rowActive]}
            onPress={() => setUnits('imperial')}
          >
            <Text style={styles.rowLabel}>Fahrenheit (°F)</Text>
            {units === 'imperial' && <Ionicons name="checkmark" size={20} color={Colors.accent.blue} />}
          </TouchableOpacity>
        </View>

        {/* Alerts */}
        <Text style={styles.sectionLabel}>WEATHER ALERTS</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <View style={styles.rowContent}>
              <Text style={styles.rowLabel}>Smart Alerts</Text>
              <Text style={styles.rowSub}>Rain, heat, and air quality notifications</Text>
            </View>
            <Switch
              value={notifEnabled}
              onValueChange={toggleNotif}
              trackColor={{ false: Colors.bg.primary, true: Colors.accent.blue }}
              thumbColor="#fff"
            />
          </View>
        </View>

        <Text style={styles.footer}>Weather data from Open-Meteo • AI by Claude</Text>
      </ScrollView>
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
  scroll: { padding: Spacing.md },
  sectionLabel: {
    color: Colors.text.muted,
    fontSize: FontSize.xs,
    fontWeight: '600',
    letterSpacing: 1,
    marginTop: Spacing.md,
    marginBottom: 6,
    marginLeft: 4,
  },
  card: {
    backgroundColor: Colors.bg.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: 14,
    gap: 12,
  },
  rowActive: {
    backgroundColor: 'rgba(14,165,233,0.08)',
  },
  rowLabel: {
    flex: 1,
    color: Colors.text.primary,
    fontSize: FontSize.base,
  },
  rowSub: {
    color: Colors.text.secondary,
    fontSize: FontSize.sm,
    marginTop: 2,
  },
  rowContent: { flex: 1 },
  divider: { height: 1, backgroundColor: Colors.border, marginLeft: Spacing.md },
  footer: {
    color: Colors.text.muted,
    fontSize: FontSize.xs,
    textAlign: 'center',
    marginTop: Spacing.xl,
  },
});
