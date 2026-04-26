import { AI_SUMMARY_ENDPOINT } from '../constants/config';
import type { WeatherData } from './weather';

export type AISummaryRequest = {
  current: WeatherData['current'];
  hourly: { time: string[]; precipitation_probability: number[]; temperature_2m: number[] };
  daily: { time: string[]; temperature_2m_max: number[]; precipitation_probability_max: number[] };
  location: string;
};

export async function fetchAISummary(data: AISummaryRequest): Promise<string> {
  try {
    const res = await fetch(AI_SUMMARY_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (!res.ok) throw new Error('AI summary failed');

    const json = await res.json();
    return json.summary ?? '';
  } catch {
    return buildFallbackSummary(data);
  }
}

function buildFallbackSummary(data: AISummaryRequest): string {
  const temp = Math.round(data.current.temperature_2m);
  const rainProb = Math.max(...(data.hourly.precipitation_probability.slice(0, 6) ?? [0]));
  if (rainProb > 60) {
    return `Rain likely in the next few hours with ${temp}°C temperatures. Bring an umbrella if heading out.`;
  }
  const maxTemp = Math.round(data.daily.temperature_2m_max[0] ?? temp);
  return `Clear conditions expected with a high of ${maxTemp}°C today. Good time to be outdoors.`;
}
