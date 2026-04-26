import React, { useEffect, useState } from 'react';
import { Text, TextStyle } from 'react-native';
import { MotiView } from 'moti';

type Props = {
  value: number;
  unit: string;
  style?: TextStyle;
  duration?: number;
};

export default function AnimatedTemp({ value, unit, style, duration = 800 }: Props) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const target = Math.round(value);
    const start = display;
    const diff = target - start;
    if (diff === 0) return;
    const steps = 30;
    const stepDur = duration / steps;
    let i = 0;
    const id = setInterval(() => {
      i++;
      const next = Math.round(start + (diff * i) / steps);
      setDisplay(next);
      if (i >= steps) clearInterval(id);
    }, stepDur);
    return () => clearInterval(id);
  }, [value]);

  return (
    <MotiView
      from={{ opacity: 0, translateY: 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 600 }}
    >
      <Text style={style}>
        {display}
        <Text style={{ fontSize: (style?.fontSize ?? 72) * 0.4 }}>{unit}</Text>
      </Text>
    </MotiView>
  );
}
