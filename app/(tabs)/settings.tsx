import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';

import { useWeatherStore } from '../../store/weatherStore';
import { requestNotificationPermission } from '../../services/notifications';
import { GlassCard } from '../../components/ui/GlassCard';
import { Switch } from '../../components/ui/Switch';
import { Tabs } from '../../components/ui/Tabs';
import AnimatedGradientBg from '../../components/AnimatedGradientBg';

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
    <View className="flex-1 bg-background">
      <AnimatedGradientBg weatherCode={0} isDay={true}>
        <SafeAreaView className="flex-1" edges={['top']}>
          <MotiView
            from={{ opacity: 0, translateY: -10 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 500 }}
            className="px-5 pt-4 pb-3"
          >
            <Text className="text-foreground text-3xl font-bold">Settings</Text>
          </MotiView>

          <ScrollView contentContainerStyle={{ padding: 16, gap: 20 }} showsVerticalScrollIndicator={false}>
            {/* Location */}
            <Section title="Location" delay={100}>
              <Pressable
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  router.push('/city-search');
                }}
              >
                <GlassCard className="px-4 py-4 flex-row items-center gap-3">
                  <View className="w-9 h-9 rounded-full bg-sky-500/20 items-center justify-center">
                    <Ionicons name="search" size={16} color="#38bdf8" />
                  </View>
                  <View className="flex-1">
                    <Text className="text-foreground font-semibold text-base">Search City</Text>
                    <Text className="text-muted-foreground text-xs mt-0.5">
                      Manually pick a location
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color="#64748b" />
                </GlassCard>
              </Pressable>
            </Section>

            {/* Units */}
            <Section title="Units" delay={200}>
              <GlassCard className="p-4">
                <Tabs
                  tabs={[
                    { value: 'metric', label: '°C  km/h' },
                    { value: 'imperial', label: '°F  mph' },
                  ]}
                  value={units}
                  onChange={(v) => setUnits(v)}
                />
              </GlassCard>
            </Section>

            {/* Alerts */}
            <Section title="Notifications" delay={300}>
              <GlassCard className="p-4 flex-row items-center gap-3">
                <View className="w-9 h-9 rounded-full bg-orange-500/20 items-center justify-center">
                  <Ionicons name="notifications" size={16} color="#f97316" />
                </View>
                <View className="flex-1">
                  <Text className="text-foreground font-semibold text-base">Smart Alerts</Text>
                  <Text className="text-muted-foreground text-xs mt-0.5">
                    Rain, heat, and air quality
                  </Text>
                </View>
                <Switch value={notifEnabled} onValueChange={toggleNotif} />
              </GlassCard>
            </Section>

            {/* About */}
            <Section title="About" delay={400}>
              <GlassCard className="p-4 gap-3">
                <Row icon="cloud" color="#38bdf8" label="Weather Data" value="Open-Meteo" />
                <Row icon="sparkles" color="#a855f7" label="AI Engine" value="Claude Haiku 4.5" />
                <Row icon="code-slash" color="#22c55e" label="Built With" value="Expo + React Native" />
              </GlassCard>
            </Section>

            <MotiView
              from={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 600 }}
              className="items-center mt-2 mb-4"
            >
              <Text className="text-muted-foreground text-xs">Made with ☀️ on Expo</Text>
            </MotiView>
          </ScrollView>
        </SafeAreaView>
      </AnimatedGradientBg>
    </View>
  );
}

function Section({ title, delay, children }: { title: string; delay: number; children: React.ReactNode }) {
  return (
    <MotiView
      from={{ opacity: 0, translateY: 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'spring', damping: 18, delay }}
      style={{ gap: 8 }}
    >
      <Text className="text-muted-foreground text-xs uppercase tracking-wider font-semibold ml-1">
        {title}
      </Text>
      {children}
    </MotiView>
  );
}

function Row({ icon, color, label, value }: { icon: any; color: string; label: string; value: string }) {
  return (
    <View className="flex-row items-center gap-3">
      <Ionicons name={icon} size={16} color={color} />
      <Text className="text-muted-foreground text-sm flex-1">{label}</Text>
      <Text className="text-foreground text-sm font-medium">{value}</Text>
    </View>
  );
}
