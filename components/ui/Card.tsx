import React from 'react';
import { View, ViewProps, StyleSheet } from 'react-native';
import { Colors, Radius } from '../../constants/theme';

type Props = ViewProps & { variant?: 'default' | 'elevated' };

export default function Card({ style, variant = 'default', children, ...props }: Props) {
  return (
    <View
      style={[styles.card, variant === 'elevated' && styles.elevated, style]}
      {...props}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.bg.card,
    borderRadius: Radius.lg,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  elevated: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});
