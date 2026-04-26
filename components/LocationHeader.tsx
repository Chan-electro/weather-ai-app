import React from 'react';
import { View, Text, Pressable, ActivityIndicator } from 'react-native';
import { MotiView } from 'moti';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

type Props = {
  city: string;
  status: string;
  onChangeLocation: () => void;
};

export default function LocationHeader({ city, status, onChangeLocation }: Props) {
  function handlePress() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onChangeLocation();
  }

  return (
    <MotiView
      from={{ opacity: 0, translateY: -10 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 500 }}
      className="flex-row items-center justify-between px-5 pt-2 pb-3"
    >
      <View className="flex-1">
        <View className="flex-row items-center gap-1.5">
          <Ionicons name="location-sharp" size={14} color="#38bdf8" />
          <Text className="text-muted-foreground text-xs uppercase tracking-wider font-semibold">
            Current Location
          </Text>
        </View>
        {status === 'requesting' ? (
          <View className="flex-row items-center mt-1 gap-2">
            <ActivityIndicator size="small" color="#38bdf8" />
            <Text className="text-foreground/70 text-xl">Locating…</Text>
          </View>
        ) : (
          <Text className="text-foreground text-2xl font-bold mt-0.5" numberOfLines={1}>
            {city || 'Unknown'}
          </Text>
        )}
      </View>

      <Pressable
        onPress={handlePress}
        className="w-11 h-11 rounded-full bg-white/10 border border-white/15 items-center justify-center"
      >
        <Ionicons name="search" size={18} color="#f8fafc" />
      </Pressable>
    </MotiView>
  );
}
