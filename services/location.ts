import * as Location from 'expo-location';

export type LocationResult = {
  latitude: number;
  longitude: number;
  city: string;
};

export async function requestLocationPermission(): Promise<'granted' | 'denied'> {
  const { status } = await Location.requestForegroundPermissionsAsync();
  return status === 'granted' ? 'granted' : 'denied';
}

export async function getCurrentLocation(): Promise<LocationResult> {
  const pos = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.Balanced,
  });

  const city = await reverseGeocode(pos.coords.latitude, pos.coords.longitude);

  return {
    latitude: pos.coords.latitude,
    longitude: pos.coords.longitude,
    city,
  };
}

export async function reverseGeocode(lat: number, lon: number): Promise<string> {
  try {
    const res = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=&latitude=${lat}&longitude=${lon}&count=1&format=json`
    );
    // Open-Meteo geocoding doesn't do reverse geocode directly, use expo
    const [result] = await Location.reverseGeocodeAsync({ latitude: lat, longitude: lon });
    if (result) {
      return result.city ?? result.subregion ?? result.region ?? 'Unknown';
    }
  } catch {
    // fallback
  }
  return 'Your location';
}
