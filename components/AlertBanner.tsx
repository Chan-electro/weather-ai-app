import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSize, Spacing } from '../constants/theme';

type Props = {
  message: string;
  type?: 'rain' | 'heat' | 'aqi';
};

const ICONS = { rain: 'rainy', heat: 'thermometer', aqi: 'warning' } as const;
const COLORS = { rain: '#3b82f6', heat: '#f97316', aqi: '#ef4444' } as const;

export default function AlertBanner({ message, type = 'rain' }: Props) {
  const color = COLORS[type];
  return (
    <View style={[styles.container, { borderLeftColor: color }]}>
      <Ionicons name={ICONS[type]} size={16} color={color} />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginHorizontal: Spacing.md,
    marginTop: Spacing.sm,
    padding: 12,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 10,
    borderLeftWidth: 3,
  },
  text: {
    color: Colors.text.primary,
    fontSize: FontSize.sm,
    flex: 1,
    lineHeight: 20,
  },
});
