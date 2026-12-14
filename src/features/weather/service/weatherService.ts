import type { Coords } from '@/features/location';

import { mapWeather } from '../model/mapWeather';
import type { Weather } from '../model/weather';
import { WeatherError } from '../model/weatherError';
import type { OpenMeteoResponse } from './openMeteoTypes';

const BASE_URL = 'https://api.open-meteo.com/v1/forecast';
const TIMEOUT_MS = 10_000;

const CURRENT_FIELDS = ['temperature_2m', 'weather_code', 'is_day'];
const HOURLY_FIELDS = [
  'temperature_2m',
  'precipitation',
  'precipitation_probability',
  'sunshine_duration',
  'uv_index',
  'weather_code',
  'is_day',
];
const DAILY_FIELDS = [
  'temperature_2m_max',
  'temperature_2m_min',
  'precipitation_sum',
  'precipitation_probability_max',
  'sunshine_duration',
  'uv_index_max',
  'weather_code',
  'sunrise',
  'sunset',
];

/** Loads the forecast for the given coordinates. Throws a WeatherError on failure. */
export async function fetchWeather(coords: Coords): Promise<Weather> {
  const response = await request(buildWeatherUrl(coords));
  return mapWeather(await parse(response));
}

export function buildWeatherUrl({ latitude, longitude }: Coords): string {
  const params: Record<string, string> = {
    latitude: String(latitude),
    longitude: String(longitude),
    timezone: 'auto',
    forecast_days: '7',
    current: CURRENT_FIELDS.join(','),
    hourly: HOURLY_FIELDS.join(','),
    daily: DAILY_FIELDS.join(','),
  };
  const query = Object.entries(params)
    .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
    .join('&');
  return `${BASE_URL}?${query}`;
}

async function request(url: string): Promise<Response> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new WeatherError('http');
    return response;
  } catch (error) {
    throw error instanceof WeatherError ? error : new WeatherError('network');
  } finally {
    clearTimeout(timeout);
  }
}

async function parse(response: Response): Promise<OpenMeteoResponse> {
  const body: unknown = await response.json().catch(() => null);
  if (!isOpenMeteoResponse(body)) throw new WeatherError('invalidResponse');
  return body;
}

// A shallow check: enough to catch error pages and API changes before mapping.
function isOpenMeteoResponse(value: unknown): value is OpenMeteoResponse {
  if (!isRecord(value)) return false;
  const { current, hourly, daily } = value;
  return (
    isRecord(current) &&
    isRecord(hourly) &&
    isRecord(daily) &&
    Array.isArray(hourly.time) &&
    Array.isArray(daily.time)
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}
