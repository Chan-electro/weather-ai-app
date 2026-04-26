import { WEATHER_API_BASE, AIR_QUALITY_API_BASE } from '../constants/config';

export type CurrentWeather = {
  temperature_2m: number;
  apparent_temperature: number;
  weather_code: number;
  wind_speed_10m: number;
  relative_humidity_2m: number;
  is_day: number;
};

export type HourlyWeather = {
  time: string[];
  temperature_2m: number[];
  precipitation_probability: number[];
  weather_code: number[];
};

export type DailyWeather = {
  time: string[];
  weather_code: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  precipitation_probability_max: number[];
  sunrise: string[];
  sunset: string[];
};

export type AirQuality = {
  current: {
    us_aqi: number;
    pm2_5: number;
  };
};

export type WeatherData = {
  current: CurrentWeather;
  hourly: HourlyWeather;
  daily: DailyWeather;
  aqi: AirQuality | null;
  latitude: number;
  longitude: number;
  timezone: string;
};

export async function fetchWeather(lat: number, lon: number): Promise<WeatherData> {
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    current: 'temperature_2m,apparent_temperature,weather_code,wind_speed_10m,relative_humidity_2m,is_day',
    hourly: 'temperature_2m,precipitation_probability,weather_code',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset',
    timezone: 'auto',
    forecast_days: '7',
    forecast_hours: '24',
  });

  const [weatherRes, aqiRes] = await Promise.allSettled([
    fetch(`${WEATHER_API_BASE}/forecast?${params}`),
    fetch(
      `${AIR_QUALITY_API_BASE}/air-quality?latitude=${lat}&longitude=${lon}&current=us_aqi,pm2_5&timezone=auto`
    ),
  ]);

  if (weatherRes.status === 'rejected' || !weatherRes.value.ok) {
    throw new Error('Failed to fetch weather data');
  }

  const weather = await weatherRes.value.json();

  let aqi: AirQuality | null = null;
  if (aqiRes.status === 'fulfilled' && aqiRes.value.ok) {
    const raw = await aqiRes.value.json();
    aqi = { current: { us_aqi: raw.current?.us_aqi ?? 0, pm2_5: raw.current?.pm2_5 ?? 0 } };
  }

  return {
    current: weather.current,
    hourly: weather.hourly,
    daily: weather.daily,
    aqi,
    latitude: weather.latitude,
    longitude: weather.longitude,
    timezone: weather.timezone,
  };
}

export async function searchCities(query: string) {
  const res = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5&language=en&format=json`
  );
  if (!res.ok) return [];
  const data = await res.json();
  return (data.results ?? []) as Array<{
    id: number;
    name: string;
    country: string;
    latitude: number;
    longitude: number;
    admin1?: string;
  }>;
}
