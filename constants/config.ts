export const WEATHER_API_BASE = 'https://api.open-meteo.com/v1';
export const AIR_QUALITY_API_BASE = 'https://air-quality-api.open-meteo.com/v1';
export const GEOCODING_API_BASE = 'https://geocoding-api.open-meteo.com/v1';

export const CACHE_DURATION_MS = 10 * 60 * 1000; // 10 min

export const AI_SUMMARY_ENDPOINT = '/api/summarize';

export const ALERT_THRESHOLDS = {
  rain: 70,        // precipitation probability %
  heat: 35,        // °C
  aqi: 150,        // US AQI
} as const;
