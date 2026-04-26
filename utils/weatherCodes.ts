// WMO Weather interpretation codes (4677)
export type WeatherInfo = {
  label: string;
  icon: string; // Ionicons name
  isDay?: boolean;
};

const CODE_MAP: Record<number, { label: string; icon: string }> = {
  0:  { label: 'Clear sky',            icon: 'sunny' },
  1:  { label: 'Mainly clear',         icon: 'sunny' },
  2:  { label: 'Partly cloudy',        icon: 'partly-sunny' },
  3:  { label: 'Overcast',             icon: 'cloudy' },
  45: { label: 'Foggy',                icon: 'cloud' },
  48: { label: 'Icy fog',              icon: 'cloud' },
  51: { label: 'Light drizzle',        icon: 'rainy' },
  53: { label: 'Drizzle',              icon: 'rainy' },
  55: { label: 'Heavy drizzle',        icon: 'rainy' },
  61: { label: 'Light rain',           icon: 'rainy' },
  63: { label: 'Rain',                 icon: 'rainy' },
  65: { label: 'Heavy rain',           icon: 'rainy' },
  66: { label: 'Freezing light rain',  icon: 'rainy' },
  67: { label: 'Freezing rain',        icon: 'rainy' },
  71: { label: 'Light snow',           icon: 'snow' },
  73: { label: 'Snow',                 icon: 'snow' },
  75: { label: 'Heavy snow',           icon: 'snow' },
  77: { label: 'Snow grains',          icon: 'snow' },
  80: { label: 'Light showers',        icon: 'rainy' },
  81: { label: 'Showers',              icon: 'rainy' },
  82: { label: 'Heavy showers',        icon: 'rainy' },
  85: { label: 'Snow showers',         icon: 'snow' },
  86: { label: 'Heavy snow showers',   icon: 'snow' },
  95: { label: 'Thunderstorm',         icon: 'thunderstorm' },
  96: { label: 'Thunderstorm + hail',  icon: 'thunderstorm' },
  99: { label: 'Thunderstorm + hail',  icon: 'thunderstorm' },
};

export function getWeatherInfo(code: number, isDay = true): WeatherInfo {
  const entry = CODE_MAP[code] ?? { label: 'Unknown', icon: 'cloudy' };
  if (code === 0 || code === 1) {
    return { ...entry, icon: isDay ? 'sunny' : 'moon', isDay };
  }
  if (code === 2) {
    return { ...entry, icon: isDay ? 'partly-sunny' : 'cloudy-night', isDay };
  }
  return { ...entry, isDay };
}

export function isDayTime(sunrise: string, sunset: string): boolean {
  const now = Date.now();
  return now >= new Date(sunrise).getTime() && now < new Date(sunset).getTime();
}
