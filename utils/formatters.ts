export type Units = 'metric' | 'imperial';

export function formatTemp(celsius: number, units: Units): string {
  if (units === 'imperial') {
    return `${Math.round(celsius * 9 / 5 + 32)}°F`;
  }
  return `${Math.round(celsius)}°C`;
}

export function formatTempNum(celsius: number, units: Units): number {
  if (units === 'imperial') return Math.round(celsius * 9 / 5 + 32);
  return Math.round(celsius);
}

export function formatWind(kmh: number, units: Units): string {
  if (units === 'imperial') return `${Math.round(kmh * 0.621)}mph`;
  return `${Math.round(kmh)}km/h`;
}

export function formatPercent(val: number): string {
  return `${Math.round(val)}%`;
}

export function formatHour(isoTime: string): string {
  const d = new Date(isoTime);
  const h = d.getHours();
  if (h === 0) return '12am';
  if (h === 12) return '12pm';
  return h < 12 ? `${h}am` : `${h - 12}pm`;
}

export function formatDayShort(isoDate: string): string {
  const d = new Date(isoDate + 'T12:00:00');
  return d.toLocaleDateString('en-US', { weekday: 'short' });
}

export function formatDayFull(isoDate: string): string {
  const d = new Date(isoDate + 'T12:00:00');
  return d.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
}

export function isToday(isoDate: string): boolean {
  const d = new Date(isoDate + 'T12:00:00');
  const now = new Date();
  return d.toDateString() === now.toDateString();
}
