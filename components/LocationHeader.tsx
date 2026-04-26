import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSize } from '../constants/theme';

type Props = {
  city: string;
  status: string;
  onChangeLocation: () => void;
};

export default function LocationHeader({ city, status, onChangeLocation }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <Ionicons name="location" size={16} color={Colors.accent.blue} />
        {status === 'requesting' ? (
          <ActivityIndicator size="small" color={Colors.accent.blue} style={{ marginLeft: 4 }} />
        ) : (
          <Text style={styles.city} numberOfLines={1}>
            {city || 'Locating…'}
          </Text>
        )}
      </View>
      <TouchableOpacity style={styles.btn} onPress={onChangeLocation} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
        <Ionicons name="search" size={18} color={Colors.text.secondary} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    flex: 1,
  },
  city: {
    color: Colors.text.primary,
    fontSize: FontSize.base,
    fontWeight: '600',
    marginLeft: 4,
  },
  btn: {
    padding: 4,
  },
});
