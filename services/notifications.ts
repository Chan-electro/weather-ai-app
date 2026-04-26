import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { ALERT_THRESHOLDS } from '../constants/config';
import type { WeatherData } from './weather';

if (Platform.OS !== 'web') {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldPlaySound: true,
      shouldSetBadge: false,
      shouldShowAlert: true,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });
}

export async function requestNotificationPermission(): Promise<boolean> {
  if (Platform.OS === 'web') return false;
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('weather-alerts', {
      name: 'Weather Alerts',
      importance: Notifications.AndroidImportance.HIGH,
    });
  }
  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
}

export async function scheduleWeatherAlerts(data: WeatherData): Promise<void> {
  if (Platform.OS === 'web') return;
  await Notifications.cancelAllScheduledNotificationsAsync();

  const { daily, aqi } = data;
  const tomorrow = daily.time[1];
  if (!tomorrow) return;

  // Rain alert
  const rainProb = daily.precipitation_probability_max[1] ?? 0;
  if (rainProb >= ALERT_THRESHOLDS.rain) {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: '🌧️ Rain Expected Tomorrow',
        body: `${rainProb}% chance of rain. Plan ahead!`,
        data: { type: 'rain' },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: getTomorrowMorning(),
      },
    });
  }

  // Heat alert
  const maxTemp = daily.temperature_2m_max[1] ?? 0;
  if (maxTemp >= ALERT_THRESHOLDS.heat) {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: '🌡️ Heat Warning Tomorrow',
        body: `High of ${Math.round(maxTemp)}°C. Stay hydrated.`,
        data: { type: 'heat' },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: getTomorrowMorning(),
      },
    });
  }

  // AQI alert
  if (aqi && aqi.current.us_aqi >= ALERT_THRESHOLDS.aqi) {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: '😷 Poor Air Quality',
        body: `AQI is ${aqi.current.us_aqi}. Limit outdoor exposure.`,
        data: { type: 'aqi' },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: new Date(Date.now() + 5000), // immediate test
      },
    });
  }
}

function getTomorrowMorning(): Date {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  d.setHours(7, 0, 0, 0);
  return d;
}
