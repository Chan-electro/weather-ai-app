import React from 'react';
import { View, Pressable, Text } from 'react-native';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';
import { cn } from '../../utils/cn';

type Tab<T extends string> = {
  value: T;
  label: string;
};

type Props<T extends string> = {
  tabs: Tab<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
};

export function Tabs<T extends string>({ tabs, value, onChange, className }: Props<T>) {
  const activeIndex = tabs.findIndex((t) => t.value === value);
  const tabWidth = 100 / tabs.length;

  return (
    <View
      className={cn('relative bg-secondary rounded-xl p-1 flex-row', className)}
    >
      <MotiView
        from={{ left: `${activeIndex * tabWidth}%` }}
        animate={{ left: `${activeIndex * tabWidth}%` }}
        transition={{ type: 'spring', damping: 20, stiffness: 250 }}
        style={{
          position: 'absolute',
          top: 4,
          bottom: 4,
          width: `${tabWidth}%`,
          backgroundColor: '#0ea5e9',
          borderRadius: 8,
        }}
      />
      {tabs.map((t) => (
        <Pressable
          key={t.value}
          onPress={() => {
            Haptics.selectionAsync();
            onChange(t.value);
          }}
          style={{ flex: 1 }}
          className="py-2 items-center justify-center z-10"
        >
          <Text
            className={cn(
              'text-sm font-semibold',
              value === t.value ? 'text-white' : 'text-muted-foreground'
            )}
          >
            {t.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}
