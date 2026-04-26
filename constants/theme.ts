export const Colors = {
  // Backgrounds
  bg: {
    primary: '#0f172a',    // slate-900
    secondary: '#1e293b',  // slate-800
    card: '#1e293b',
    cardAlt: '#0f172a',
  },
  // Sky gradient stops
  gradient: {
    clear: ['#0369a1', '#0f172a'],     // sky to dark
    cloudy: ['#334155', '#0f172a'],    // slate to dark
    rain: ['#1e3a5f', '#0f172a'],
    night: ['#1e1b4b', '#0f172a'],
  },
  // Text
  text: {
    primary: '#f8fafc',    // slate-50
    secondary: '#94a3b8',  // slate-400
    muted: '#64748b',      // slate-500
    accent: '#38bdf8',     // sky-400
  },
  // Accents
  accent: {
    blue: '#0ea5e9',
    orange: '#f97316',
    red: '#ef4444',
    green: '#22c55e',
    yellow: '#eab308',
  },
  border: '#334155',       // slate-700
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export const FontSize = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
  '4xl': 36,
  '5xl': 48,
  '6xl': 60,
} as const;
