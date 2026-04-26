import { useCallback, useEffect, useState } from 'react';
import { fetchWeather } from '../services/weather';
import { useWeatherStore } from '../store/weatherStore';
import { CACHE_DURATION_MS } from '../constants/config';

export function useWeather() {
  const { coords, weatherData, lastFetched, setWeatherData } = useWeatherStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async (force = false) => {
    if (!coords) return;

    const cached = lastFetched && Date.now() - lastFetched < CACHE_DURATION_MS;
    if (cached && !force && weatherData) return;

    setLoading(true);
    setError(null);
    try {
      const data = await fetchWeather(coords.latitude, coords.longitude);
      setWeatherData(data);
    } catch (e) {
      setError('Unable to load weather. Check your connection.');
    } finally {
      setLoading(false);
    }
  }, [coords, lastFetched, weatherData, setWeatherData]);

  useEffect(() => {
    fetchData();
  }, [coords]);

  const refresh = useCallback(() => fetchData(true), [fetchData]);

  return { data: weatherData, loading, error, refresh };
}
