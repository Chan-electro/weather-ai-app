import React from 'react';
import { Pressable } from 'react-native';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';

type Props = {
  value: boolean;
  onValueChange: (val: boolean) => void;
  disabled?: boolean;
};

export function Switch({ value, onValueChange, disabled }: Props) {
  function toggle() {
    Haptics.selectionAsync();
    onValueChange(!value);
  }

  return (
    <Pressable onPress={toggle} disabled={disabled}>
      <MotiView
        from={{ backgroundColor: '#1e293b' }}
        animate={{ backgroundColor: value ? '#0ea5e9' : '#1e293b' }}
        transition={{ type: 'timing', duration: 200 }}
        style={{
          width: 50,
          height: 28,
          borderRadius: 14,
          padding: 2,
          opacity: disabled ? 0.5 : 1,
        }}
      >
        <MotiView
          from={{ translateX: 0 }}
          animate={{ translateX: value ? 22 : 0 }}
          transition={{ type: 'spring', damping: 18, stiffness: 200 }}
          style={{
            width: 24,
            height: 24,
            borderRadius: 12,
            backgroundColor: '#fff',
            shadowColor: '#000',
            shadowOpacity: 0.2,
            shadowRadius: 2,
            shadowOffset: { width: 0, height: 1 },
            elevation: 2,
          }}
        />
      </MotiView>
    </Pressable>
  );
}
