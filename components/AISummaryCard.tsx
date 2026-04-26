import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Card from './ui/Card';
import Skeleton from './ui/Skeleton';
import { Colors, FontSize, Spacing } from '../constants/theme';

type Props = {
  summary: string;
  loading: boolean;
};

export default function AISummaryCard({ summary, loading }: Props) {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (summary) {
      Animated.timing(opacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
    }
  }, [summary]);

  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <Ionicons name="sparkles" size={16} color={Colors.accent.blue} />
        <Text style={styles.title}>AI Summary</Text>
      </View>

      {loading ? (
        <View style={styles.skeletons}>
          <Skeleton height={14} width="100%" />
          <Skeleton height={14} width="80%" style={{ marginTop: 8 }} />
        </View>
      ) : summary ? (
        <Animated.Text style={[styles.summary, { opacity }]}>
          {summary}
        </Animated.Text>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: Spacing.md,
    marginTop: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 10,
  },
  title: {
    color: Colors.text.accent,
    fontSize: FontSize.sm,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  skeletons: { gap: 8 },
  summary: {
    color: Colors.text.primary,
    fontSize: FontSize.base,
    lineHeight: 24,
  },
});
