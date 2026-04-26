import { create } from 'zustand';
import type { WeatherData } from '../services/weather';
import type { Units } from '../utils/formatters';

type Coords = { latitude: number; longitude: number };

type WeatherStore = {
  coords: Coords | null;
  city: string;
  units: Units;
  weatherData: WeatherData | null;
  lastFetched: number | null;
  setCoords: (coords: Coords, city?: string) => void;
  setCity: (city: string) => void;
  setUnits: (units: Units) => void;
  setWeatherData: (data: WeatherData) => void;
  clearCache: () => void;
};

export const useWeatherStore = create<WeatherStore>((set) => ({
  coords: null,
  city: '',
  units: 'metric',
  weatherData: null,
  lastFetched: null,

  setCoords: (coords, city) =>
    set({ coords, city: city ?? '', weatherData: null, lastFetched: null }),

  setCity: (city) => set({ city }),

  setUnits: (units) => set({ units }),

  setWeatherData: (data) => set({ weatherData: data, lastFetched: Date.now() }),

  clearCache: () => set({ weatherData: null, lastFetched: null }),
}));
