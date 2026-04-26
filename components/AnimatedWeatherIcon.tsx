import React, { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  withDelay,
  Easing,
} from 'react-native-reanimated';
import Svg, { Circle, Path, G, Defs, RadialGradient, Stop, Ellipse } from 'react-native-svg';

type Props = {
  code: number;
  isDay?: boolean;
  size?: number;
};

export default function AnimatedWeatherIcon({ code, isDay = true, size = 140 }: Props) {
  if (code === 0 || code === 1) {
    return isDay ? <Sun size={size} /> : <Moon size={size} />;
  }
  if (code === 2) return isDay ? <PartlyCloudy size={size} /> : <CloudyNight size={size} />;
  if (code === 3 || code === 45 || code === 48) return <Cloudy size={size} />;
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return <Rain size={size} />;
  if (code >= 71 && code <= 86) return <Snow size={size} />;
  if (code >= 95) return <Storm size={size} />;
  return <Cloudy size={size} />;
}

const AnimatedG = Animated.createAnimatedComponent(G);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

function Sun({ size }: { size: number }) {
  const rotate = useSharedValue(0);
  const scale = useSharedValue(1);

  useEffect(() => {
    rotate.value = withRepeat(withTiming(360, { duration: 30000, easing: Easing.linear }), -1);
    scale.value = withRepeat(
      withSequence(
        withTiming(1.05, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 1500, easing: Easing.inOut(Easing.ease) })
      ),
      -1
    );
  }, []);

  const raysStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotate.value}deg` }],
  }));
  const coreStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Animated.View style={[{ position: 'absolute' }, raysStyle]}>
        <Svg width={size} height={size} viewBox="0 0 100 100">
          <G stroke="#fde68a" strokeWidth={3} strokeLinecap="round" opacity={0.9}>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
              const rad = (angle * Math.PI) / 180;
              const x1 = 50 + Math.cos(rad) * 32;
              const y1 = 50 + Math.sin(rad) * 32;
              const x2 = 50 + Math.cos(rad) * 42;
              const y2 = 50 + Math.sin(rad) * 42;
              return <Path key={angle} d={`M${x1} ${y1} L${x2} ${y2}`} />;
            })}
          </G>
        </Svg>
      </Animated.View>
      <Animated.View style={coreStyle}>
        <Svg width={size} height={size} viewBox="0 0 100 100">
          <Defs>
            <RadialGradient id="sunGrad" cx="50%" cy="50%" r="50%">
              <Stop offset="0%" stopColor="#fef3c7" />
              <Stop offset="60%" stopColor="#fbbf24" />
              <Stop offset="100%" stopColor="#f59e0b" />
            </RadialGradient>
          </Defs>
          <Circle cx={50} cy={50} r={22} fill="url(#sunGrad)" />
          <Circle cx={50} cy={50} r={26} fill="#fbbf24" opacity={0.25} />
        </Svg>
      </Animated.View>
    </View>
  );
}

function Moon({ size }: { size: number }) {
  const glow = useSharedValue(0.3);
  useEffect(() => {
    glow.value = withRepeat(
      withSequence(
        withTiming(0.6, { duration: 2000 }),
        withTiming(0.3, { duration: 2000 })
      ),
      -1
    );
  }, []);
  const style = useAnimatedStyle(() => ({ opacity: glow.value }));

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <Defs>
          <RadialGradient id="moonGrad" cx="40%" cy="40%" r="60%">
            <Stop offset="0%" stopColor="#f8fafc" />
            <Stop offset="100%" stopColor="#cbd5e1" />
          </RadialGradient>
        </Defs>
        <Circle cx={55} cy={50} r={26} fill="url(#moonGrad)" />
        <Circle cx={48} cy={50} r={22} fill="#0a0f1c" />
        <Circle cx={70} cy={42} r={2} fill="#94a3b8" opacity={0.4} />
        <Circle cx={62} cy={58} r={1.5} fill="#94a3b8" opacity={0.3} />
      </Svg>
      <Animated.View style={[{ position: 'absolute' }, style]}>
        <Svg width={size} height={size} viewBox="0 0 100 100">
          <Circle cx={55} cy={50} r={36} fill="#cbd5e1" opacity={0.15} />
        </Svg>
      </Animated.View>
    </View>
  );
}

function Cloud({ x, y, opacity = 1 }: { x: number; y: number; opacity?: number }) {
  return (
    <G opacity={opacity}>
      <Ellipse cx={x} cy={y} rx={20} ry={11} fill="#f1f5f9" />
      <Circle cx={x - 12} cy={y - 4} r={9} fill="#f1f5f9" />
      <Circle cx={x + 6} cy={y - 8} r={11} fill="#f1f5f9" />
      <Circle cx={x + 14} cy={y - 2} r={8} fill="#f1f5f9" />
    </G>
  );
}

function Cloudy({ size }: { size: number }) {
  const float = useSharedValue(0);
  useEffect(() => {
    float.value = withRepeat(
      withSequence(
        withTiming(4, { duration: 2500, easing: Easing.inOut(Easing.ease) }),
        withTiming(-4, { duration: 2500, easing: Easing.inOut(Easing.ease) })
      ),
      -1
    );
  }, []);
  const style = useAnimatedStyle(() => ({ transform: [{ translateX: float.value }] }));

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Animated.View style={style}>
        <Svg width={size} height={size} viewBox="0 0 100 100">
          <Cloud x={50} y={55} />
          <Cloud x={32} y={42} opacity={0.7} />
        </Svg>
      </Animated.View>
    </View>
  );
}

function PartlyCloudy({ size }: { size: number }) {
  const rotate = useSharedValue(0);
  const cloudFloat = useSharedValue(0);
  useEffect(() => {
    rotate.value = withRepeat(withTiming(360, { duration: 30000, easing: Easing.linear }), -1);
    cloudFloat.value = withRepeat(
      withSequence(
        withTiming(3, { duration: 2500 }),
        withTiming(-3, { duration: 2500 })
      ),
      -1
    );
  }, []);
  const sunStyle = useAnimatedStyle(() => ({ transform: [{ rotate: `${rotate.value}deg` }] }));
  const cloudStyle = useAnimatedStyle(() => ({ transform: [{ translateX: cloudFloat.value }] }));

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Animated.View style={[{ position: 'absolute', top: 6, left: 12 }, sunStyle]}>
        <Svg width={size * 0.55} height={size * 0.55} viewBox="0 0 100 100">
          <G stroke="#fde68a" strokeWidth={3} strokeLinecap="round" opacity={0.9}>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
              const rad = (angle * Math.PI) / 180;
              const x1 = 50 + Math.cos(rad) * 30;
              const y1 = 50 + Math.sin(rad) * 30;
              const x2 = 50 + Math.cos(rad) * 42;
              const y2 = 50 + Math.sin(rad) * 42;
              return <Path key={angle} d={`M${x1} ${y1} L${x2} ${y2}`} />;
            })}
          </G>
          <Circle cx={50} cy={50} r={22} fill="#fbbf24" />
        </Svg>
      </Animated.View>
      <Animated.View style={cloudStyle}>
        <Svg width={size} height={size} viewBox="0 0 100 100">
          <Cloud x={55} y={65} />
        </Svg>
      </Animated.View>
    </View>
  );
}

function CloudyNight({ size }: { size: number }) {
  const float = useSharedValue(0);
  useEffect(() => {
    float.value = withRepeat(
      withSequence(
        withTiming(3, { duration: 2500 }),
        withTiming(-3, { duration: 2500 })
      ),
      -1
    );
  }, []);
  const style = useAnimatedStyle(() => ({ transform: [{ translateX: float.value }] }));

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size * 0.5} height={size * 0.5} viewBox="0 0 100 100" style={{ position: 'absolute', top: 8, right: 14 }}>
        <Circle cx={55} cy={50} r={26} fill="#f8fafc" />
        <Circle cx={48} cy={50} r={22} fill="#0a0f1c" />
      </Svg>
      <Animated.View style={style}>
        <Svg width={size} height={size} viewBox="0 0 100 100">
          <Cloud x={55} y={65} opacity={0.85} />
        </Svg>
      </Animated.View>
    </View>
  );
}

function Rain({ size }: { size: number }) {
  const cloudFloat = useSharedValue(0);
  const drops = [0, 1, 2, 3, 4].map(() => useSharedValue(0));

  useEffect(() => {
    cloudFloat.value = withRepeat(
      withSequence(
        withTiming(3, { duration: 2500 }),
        withTiming(-3, { duration: 2500 })
      ),
      -1
    );
    drops.forEach((d, i) => {
      d.value = withRepeat(
        withDelay(i * 200, withTiming(1, { duration: 1200, easing: Easing.in(Easing.ease) })),
        -1
      );
    });
  }, []);

  const cloudStyle = useAnimatedStyle(() => ({ transform: [{ translateX: cloudFloat.value }] }));

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Animated.View style={cloudStyle}>
        <Svg width={size} height={size} viewBox="0 0 100 100">
          <Cloud x={50} y={45} />
        </Svg>
      </Animated.View>
      <View style={{ position: 'absolute', top: '55%', width: '100%', height: '45%' }}>
        {drops.map((d, i) => (
          <Drop key={i} progress={d} index={i} size={size} />
        ))}
      </View>
    </View>
  );
}

function Drop({ progress, index, size }: { progress: any; index: number; size: number }) {
  const positions = [25, 40, 55, 65, 75];
  const left = positions[index % positions.length];

  const style = useAnimatedStyle(() => ({
    transform: [{ translateY: progress.value * 35 }],
    opacity: progress.value < 0.1 ? progress.value * 10 : progress.value > 0.9 ? (1 - progress.value) * 10 : 1,
  }));

  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          left: `${left}%`,
          top: 0,
          width: 4,
          height: 12,
          borderRadius: 4,
          backgroundColor: '#60a5fa',
        },
        style,
      ]}
    />
  );
}

function Snow({ size }: { size: number }) {
  const flakes = [0, 1, 2, 3, 4].map(() => useSharedValue(0));

  useEffect(() => {
    flakes.forEach((f, i) => {
      f.value = withRepeat(
        withDelay(i * 300, withTiming(1, { duration: 2500, easing: Easing.linear })),
        -1
      );
    });
  }, []);

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <Cloud x={50} y={45} />
      </Svg>
      <View style={{ position: 'absolute', top: '55%', width: '100%', height: '45%' }}>
        {flakes.map((f, i) => (
          <Flake key={i} progress={f} index={i} />
        ))}
      </View>
    </View>
  );
}

function Flake({ progress, index }: { progress: any; index: number }) {
  const positions = [22, 38, 55, 68, 80];
  const left = positions[index % positions.length];

  const style = useAnimatedStyle(() => ({
    transform: [
      { translateY: progress.value * 40 },
      { translateX: Math.sin(progress.value * Math.PI * 2) * 6 },
      { rotate: `${progress.value * 360}deg` },
    ],
    opacity: progress.value < 0.1 ? progress.value * 10 : progress.value > 0.9 ? (1 - progress.value) * 10 : 1,
  }));

  return (
    <Animated.View
      style={[
        { position: 'absolute', left: `${left}%`, top: 0, width: 8, height: 8, alignItems: 'center', justifyContent: 'center' },
        style,
      ]}
    >
      <Svg width={10} height={10} viewBox="0 0 10 10">
        <G stroke="#e0f2fe" strokeWidth={1} strokeLinecap="round">
          <Path d="M5 1 L5 9" />
          <Path d="M1 5 L9 5" />
          <Path d="M2 2 L8 8" />
          <Path d="M8 2 L2 8" />
        </G>
      </Svg>
    </Animated.View>
  );
}

function Storm({ size }: { size: number }) {
  const flash = useSharedValue(0);
  useEffect(() => {
    flash.value = withRepeat(
      withSequence(
        withTiming(0, { duration: 2000 }),
        withTiming(1, { duration: 80 }),
        withTiming(0, { duration: 100 }),
        withTiming(1, { duration: 60 }),
        withTiming(0, { duration: 1500 })
      ),
      -1
    );
  }, []);

  const flashStyle = useAnimatedStyle(() => ({ opacity: flash.value }));

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <Cloud x={50} y={42} opacity={0.85} />
        <Path
          d="M48 56 L42 76 L52 76 L46 95 L62 70 L52 70 L58 56 Z"
          fill="#fbbf24"
        />
      </Svg>
      <Animated.View style={[{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }, flashStyle]} pointerEvents="none">
        <View style={{ flex: 1, backgroundColor: '#fef3c7', opacity: 0.3 }} />
      </Animated.View>
    </View>
  );
}
