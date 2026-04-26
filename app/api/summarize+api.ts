import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(request: Request): Promise<Response> {
  try {
    const body = await request.json();
    const { current, hourly, daily, location } = body;

    const prompt = `You are a concise weather assistant. Given this forecast data for ${location ?? 'the user\'s location'}, write exactly 2 short sentences:
1. The most relevant near-term condition (next 6 hours).
2. An actionable suggestion (best window to go out, what to bring).

Rules: Never invent data. Use Celsius. Plain language. No emoji.

Current: ${current.temperature_2m}°C, feels like ${current.apparent_temperature}°C, ${current.relative_humidity_2m}% humidity, wind ${current.wind_speed_10m}km/h.
Next 6h rain probability: ${hourly.precipitation_probability?.slice(0, 6).join(', ')}%.
Today high: ${daily.temperature_2m_max?.[0]}°C, low: ${daily.temperature_2m_min?.[0]}°C.
Tomorrow rain probability: ${daily.precipitation_probability_max?.[1]}%.`;

    const message = await client.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 120,
      temperature: 0.3,
      messages: [{ role: 'user', content: prompt }],
    });

    const summary = message.content[0]?.type === 'text' ? message.content[0].text : '';

    return Response.json({ summary });
  } catch (err) {
    console.error('AI summarize error:', err);
    return Response.json({ summary: '' }, { status: 500 });
  }
}
