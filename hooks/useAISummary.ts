import { useEffect, useState } from 'react';
import { fetchAISummary } from '../services/ai';
import type { WeatherData } from '../services/weather';
import { useWeatherStore } from '../store/weatherStore';

export function useAISummary(data: WeatherData | null) {
  const { city } = useWeatherStore();
  const [summary, setSummary] = useState<string>('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!data) return;
    let cancelled = false;

    setLoading(true);
    setSummary('');

    fetchAISummary({
      current: data.current,
      hourly: {
        time: data.hourly.time,
        precipitation_probability: data.hourly.precipitation_probability,
        temperature_2m: data.hourly.temperature_2m,
      },
      daily: {
        time: data.daily.time,
        temperature_2m_max: data.daily.temperature_2m_max,
        precipitation_probability_max: data.daily.precipitation_probability_max,
      },
      location: city,
    }).then((s) => {
      if (!cancelled) {
        setSummary(s);
        setLoading(false);
      }
    });

    return () => { cancelled = true; };
  }, [data?.latitude, data?.longitude, city]);

  return { summary, loading };
}
