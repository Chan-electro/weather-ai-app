import { useCallback, useEffect, useState } from 'react';
import { requestLocationPermission, getCurrentLocation } from '../services/location';
import { useWeatherStore } from '../store/weatherStore';

type Status = 'idle' | 'requesting' | 'granted' | 'denied' | 'error';

export function useLocation() {
  const { coords, city, setCoords } = useWeatherStore();
  const [status, setStatus] = useState<Status>(coords ? 'granted' : 'idle');

  const requestLocation = useCallback(async () => {
    setStatus('requesting');
    const permission = await requestLocationPermission();
    if (permission === 'denied') {
      setStatus('denied');
      return;
    }
    try {
      const loc = await getCurrentLocation();
      setCoords({ latitude: loc.latitude, longitude: loc.longitude }, loc.city);
      setStatus('granted');
    } catch {
      setStatus('error');
    }
  }, [setCoords]);

  useEffect(() => {
    if (!coords) {
      requestLocation();
    }
  }, []);

  return { coords, city, status, requestLocation };
}
